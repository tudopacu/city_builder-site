import { createContext, useState, useCallback, ReactNode, useEffect, useRef } from 'react';
import type { AuthState, RegisterRequest, LoginRequest } from '../types/auth';
import { authApi } from '../modules/authApi';

/**
 * Authentication context interface
 */
export interface AuthContextType extends AuthState {
  register: (data: RegisterRequest) => Promise<boolean>;
  login: (data: LoginRequest) => Promise<boolean>;
  logout: () => Promise<void>;
  /** Asks the API whether the session cookie is still valid and updates the state to match. */
  validateSession: () => Promise<boolean>;
}

/**
 * Authentication context
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Keys that earlier portal versions used to keep the player in localStorage. The session now
 * lives only in the HttpOnly auth_token cookie and the API answers who is signed in, so these
 * are removed when the portal loads.
 */
const LEGACY_STORAGE_KEYS = ['city_builder_user', 'city_builder_last_login_at'] as const;

/**
 * Authentication Provider Props
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Authentication Provider Component
 * Manages authentication state and provides auth functions to child components
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    player: null,
    loading: true,
    error: null,
  });

  // Bumped by every login and logout, so a session check that was in flight when the player
  // signed in or out cannot overwrite the newer state.
  const authGeneration = useRef(0);

  const validateSession = useCallback(async (): Promise<boolean> => {
    const generation = authGeneration.current;
    const response = await authApi.session();
    const player = response.success ? response.player : undefined;

    if (generation === authGeneration.current) {
      setState(prev => ({
        ...prev,
        isAuthenticated: Boolean(player),
        player: player ?? null,
        loading: false,
      }));
    }

    return Boolean(player);
  }, []);

  /**
   * Initialize auth state from the API
   */
  useEffect(() => {
    LEGACY_STORAGE_KEYS.forEach(key => localStorage.removeItem(key));
    void validateSession();
  }, [validateSession]);

  /**
   * Check again when the player returns to the tab, so a session that expired or was ended
   * elsewhere shows as signed out.
   */
  useEffect(() => {
    const recheck = () => {
      if (document.visibilityState === 'visible') {
        void validateSession();
      }
    };

    document.addEventListener('visibilitychange', recheck);
    return () => document.removeEventListener('visibilitychange', recheck);
  }, [validateSession]);

  /**
   * Register a new player
   */
  const register = useCallback(async (data: RegisterRequest): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    const response = await authApi.register(data);

    if (response.success  && response.player) {
      setState({
        isAuthenticated: false,
        player: null,
        loading: false,
        error: null,
      });
      return true;
    } else {
      setState(prev => ({
        ...prev,
        loading: false,
        error: response.message || 'Registration failed',
      }));
      return false;
    }
  }, []);

  /**
   * Login a player
   */
  const login = useCallback(async (data: LoginRequest): Promise<boolean> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    const response = await authApi.login(data);

    if (response.success && response.player) {
      authGeneration.current += 1;
      setState({
        isAuthenticated: true,
        player: response.player,
        loading: false,
        error: null,
      });
      return true;
    } else {
      setState(prev => ({
        ...prev,
        loading: false,
        error: response.message || 'Login failed',
      }));
      return false;
    }
  }, []);

  /**
   * Logout the current player
   */
  const logout = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      await authApi.logout();
    } catch (error) {
      void error;
    }

    authGeneration.current += 1;
    setState({
      isAuthenticated: false,
      player: null,
      loading: false,
      error: null,
    });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout, validateSession }}>
      {children}
    </AuthContext.Provider>
  );
}
