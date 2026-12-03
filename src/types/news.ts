/**
 * News article item
 */
export interface NewsItem {
  id: number;
  title: string;
  content: string;
  image_url: string;
  created_at: string;
}

/**
 * News API response
 */
export interface NewsResponse {
  success: boolean;
  news: NewsItem[];
  totalCount: number;
  totalPages: number;
  page: number;
  pageSize: number;
  message?: string;
}
