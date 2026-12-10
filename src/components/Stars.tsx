import { Icon } from './Icon';

export function Stars({ rating, size = 14, label, emptyLabel }: { rating: number | null; size?: number; label?: string; emptyLabel?: string }) {
  if (rating == null) return <span className="stars-empty">{emptyLabel || '—'}</span>;
  return (
    <span className="stars" role="img" aria-label={label || (rating == null ? '—' : `${rating} / 5`)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Icon key={i} name="star" size={size} className={`star${rating != null && i <= rating ? ' on' : ''}`} />
      ))}
    </span>
  );
}
