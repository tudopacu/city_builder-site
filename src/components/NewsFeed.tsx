import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { newsApi } from '../modules/newsApi';
import type { NewsResponse } from '../types/news';
import { NewsItem } from './NewsItem';
import { Pagination } from './Pagination';

interface NewsFeedProps {
  page: number;
  pageSize: number;
  paginate?: boolean;
}

export function NewsFeed({ page, pageSize, paginate = false }: NewsFeedProps) {
  const [response, setResponse] = useState<NewsResponse | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    newsApi.getNews(page, pageSize).then((result) => {
      if (active) setResponse(result);
    });
    return () => { active = false; };
  }, [page, pageSize, attempt]);

  if (paginate && response?.success && page > Math.max(1, response.totalPages)) {
    return <Navigate to={response.totalPages > 1 ? `/news?page=${response.totalPages}` : '/news'} replace />;
  }

  return (
    <>
      {!response ? (
        <p className="news-status" role="status">Loading news…</p>
      ) : !response.success ? (
        <div className="news-status">
          <p role="alert">News could not be loaded.</p>
          <button type="button" className="portal-button" onClick={() => {
            setResponse(null);
            setAttempt(attempt + 1);
          }}>Try again</button>
        </div>
      ) : response.news.length === 0 ? (
        <p className="news-status">No news articles available at the moment.</p>
      ) : (
        <div className="news-list">
          {response.news.map((item) => <NewsItem key={item.id} item={item} heading={paginate ? 'h2' : 'h3'} />)}
        </div>
      )}
      {paginate && response?.success && <Pagination currentPage={page} totalPages={response.totalPages} />}
    </>
  );
}
