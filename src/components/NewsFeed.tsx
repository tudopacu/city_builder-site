import { useEffect, useState } from 'react';
import { newsApi } from '../modules/newsApi';
import type { NewsResponse } from '../types/news';
import { NewsItem } from './NewsItem';
import { Pagination } from './Pagination';

const pageSize = 3;

export function NewsFeed() {
  const [currentPage, setCurrentPage] = useState(1);
  const [response, setResponse] = useState<NewsResponse | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    newsApi.getNews(currentPage, pageSize).then((result) => {
      if (active) setResponse(result);
    });
    return () => { active = false; };
  }, [currentPage, attempt]);

  const changePage = (page: number) => {
    setResponse(null);
    setCurrentPage(page);
  };

  return (
    <section className="portal-panel news-panel" aria-labelledby="news-heading">
      <h2 id="news-heading">News</h2>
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
          {response.news.map((item) => <NewsItem key={item.id} item={item} />)}
        </div>
      )}
      <Pagination currentPage={currentPage} totalPages={response?.success ? Math.ceil(response.total / pageSize) : 0}
        onPageChange={changePage} />
    </section>
  );
}
