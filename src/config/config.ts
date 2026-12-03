/**
 * API configuration
 */
export const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

/**
 * Game configuration
 */
export const GAME_BASE_URL = import.meta.env.VITE_GAME_URL || 'http://localhost:8080';

/**
 * CDN configuration
 */
export const CDN_BASE_URL = import.meta.env.VITE_CDN_URL ?? '';
