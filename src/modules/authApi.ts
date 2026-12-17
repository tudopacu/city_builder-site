import type { RegisterRequest, LoginRequest, AuthResponse } from '../types/auth';

import { API_BASE_URL } from '../config/config.ts';

/**
 * Authentication API Module
 * Handles all authentication-related API calls
 */
export const authApi = {
  /**
   * Register a new player
   */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(API_BASE_URL + `/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok) {
        return {
          success: false,
          message: result.error || 'Registration failed',
        };
      }

      return {
        success: true,
        player: result.player,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  },

  /**
   * Login a player
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(API_BASE_URL + `/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok) {
        return {
          success: false,
          message: result.error || 'Login failed',
        };
      }

      return {
        success: true,
        player: result.player,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  },

  /**
   * Logout a player
   */
  async logout(): Promise<AuthResponse> {
    try {
      const response = await fetch(API_BASE_URL + `/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok) {
        return {
          success: false,
          message: result.error || 'Logout failed',
        };
      }

      return {
        success: true,
        message: 'Logged out successfully',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  },

  /**
   * Ask the API who is signed in. The auth_token cookie is HttpOnly, so page scripts cannot
   * see it and this request is how the portal learns whether a session exists: 200 returns
   * the player, 401 means no valid cookie, and 404 means the player no longer exists.
   */
  async session(): Promise<AuthResponse> {
    try {
      const response = await fetch(API_BASE_URL + `/game/get_player`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        return {
          success: false,
          message: response.status === 401 ? 'Not signed in' : 'Session check failed',
        };
      }

      const result = await response.json();

      return {
        success: true,
        player: result.player,
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  },
};
