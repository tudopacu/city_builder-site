import { useEffect } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { NewsFeed } from './NewsFeed';
import { PortalPage } from './PortalPage';
import './NewsPage.css';

export function NewsPage() {
  const [params] = useSearchParams();
  const pageParam = params.get('page') ?? '1';
  const page = Number(pageParam);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);

  if (!/^[1-9]\d*$/.test(pageParam) || !Number.isSafeInteger(page)) {
    return <Navigate to="/news" replace />;
  }

  return (
    <PortalPage page="news" title="News" backTo="/" backLabel="Back to home">
      <NewsFeed key={page} page={page} pageSize={10} paginate />
    </PortalPage>
  );
}
