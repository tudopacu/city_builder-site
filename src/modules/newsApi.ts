import type { NewsResponse } from '../types/news';
import { API_BASE_URL } from '../config/config';

/**
 * News API Module
 * Handles all news-related API calls
 */
export const newsApi = {
  /**
   * Fetch news articles with pagination
   */
  async getNews(page: number = 1, pageSize: number = 10): Promise<NewsResponse> {
    try {
      const response = await fetch(`${API_BASE_URL || '/api'}/news?page=${page}&pageSize=${pageSize}`);

      const result = await response.json();
      
      if (!response.ok) {
        return {
          success: false,
          news: [],
          totalCount: 0,
          totalPages: 0,
          page,
          pageSize,
          message: result.error || 'Failed to fetch news',
        };
      }

      return {
        success: true,
        news: result.news || [],
        totalCount: result.totalCount,
        totalPages: result.totalPages,
        page: result.page || page,
        pageSize: result.pageSize || pageSize,
      };
    } catch (error) {
      return {
        success: false,
        news: [],
        totalCount: 0,
        totalPages: 0,
        page,
        pageSize,
        message: error instanceof Error ? error.message : 'Network error occurred',
      };
    }
  },
};
