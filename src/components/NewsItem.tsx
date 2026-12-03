import type { NewsItem as NewsItemType } from '../types/news';
import { CDN_BASE_URL } from '../config/config';

const fallbackImage = '/images/home/news-landscape.png';

/**
 * NewsItem Component Props
 */
interface NewsItemProps {
  item: NewsItemType;
  heading: 'h2' | 'h3';
}

/**
 * NewsItem Component
 * Displays a single news article with image on left and text on right
 */
export function NewsItem({ item, heading: Heading }: NewsItemProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getImageUrl = (imageUrl: string) => {
    if (!imageUrl || /^https?:\/\//i.test(imageUrl) || !CDN_BASE_URL) {
      return imageUrl;
    }

    const normalizedBaseUrl = CDN_BASE_URL.replace(/\/+$/, '');
    const normalizedImageUrl = imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`;

    return `${normalizedBaseUrl}${normalizedImageUrl}`;
  };

  return (
    <article className="news-item">
      <img className="news-image" src={getImageUrl(item.image_url) || fallbackImage} alt=""
        onError={({ currentTarget }) => {
          if (currentTarget.getAttribute('src') !== fallbackImage) currentTarget.src = fallbackImage;
        }} />
      <div>
        <Heading>{item.title}</Heading>
        <time dateTime={item.created_at}>{formatDate(item.created_at)}</time>
        <p>{item.content}</p>
      </div>
    </article>
  );
}
