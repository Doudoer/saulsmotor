import { Link } from 'react-router-dom';
import { useLang, telHref, phoneDisplay } from '../lang';
import { Icon } from '../components/Icon';
import { Stars } from '../components/Stars';
import { reviews, RATING_BREAKDOWN, REVIEW_SOURCE, REVIEW_SOURCE_URL, REVIEW_THEMES, reviewDate } from '../data/reviews';

const total = Object.values(RATING_BREAKDOWN).reduce((a, b) => a + b, 0);
const sum = Object.entries(RATING_BREAKDOWN).reduce((a, [stars, count]) => a + Number(stars) * count, 0);
const average = sum / total;

export default function Reviews() {
  const { t, lang } = useLang();
  const sorted = [...reviews].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t.reviews.eyebrow}</span>
          <h1>{t.reviews.title}</h1>
          <p>{t.reviews.sub}</p>
          <div className="page-head-meta">
            <Stars rating={Math.round(average)} size={17} label={`${average.toFixed(1)} / 5`} />
            <span className="meta-chip"><strong>{average.toFixed(1)}</strong> {t.reviews.outOf}</span>
            <span className="meta-chip">{t.reviews.ratingCount}</span>
            <a className="inline-link" href={REVIEW_SOURCE_URL} target="_blank" rel="noreferrer">
              {REVIEW_SOURCE} <Icon name="arrow" size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container reviews-layout">
          <aside className="reviews-side">
            <div className="rating-card">
              <span className="rating-label">{t.reviews.ratingTitle}</span>
              <div className="rating-big">
                <strong>{average.toFixed(1)}</strong>
                <span>/ 5</span>
              </div>
              <Stars rating={Math.round(average)} size={17} label={`${average.toFixed(1)} / 5`} />
              <div className="rating-bars">
                {[5, 4, 3, 2, 1].map((n) => (
                  <div className="rating-row" key={n}>
                    <span className="rating-n">{n} <Icon name="star" size={11} /></span>
                    <span className="rating-track">
                      <span className="rating-fill" style={{ width: `${(RATING_BREAKDOWN[n] / total) * 100}%` }} />
                    </span>
                    <span className="rating-count">{RATING_BREAKDOWN[n]}</span>
                  </div>
                ))}
              </div>
              <a className="rating-source" href={REVIEW_SOURCE_URL} target="_blank" rel="noreferrer">
                {t.reviews.sourceLink} <Icon name="arrow" size={13} />
              </a>
            </div>

            <div className="howto-card">
              <h3>{t.reviews.howToTitle}</h3>
              <p>{t.reviews.howToBody}</p>
              <p>{t.reviews.howToBody2}</p>
            </div>
          </aside>

          <div className="reviews-list">
            {sorted.map((r) => {
              const theme = REVIEW_THEMES[r.theme];
              return (
                <article className="review-full" key={r.id}>
                  <header className="review-full-top">
                    <Stars rating={r.rating} label={r.rating == null ? (lang === 'es' ? 'Sin calificación' : 'No rating') : `${r.rating} / 5`} emptyLabel={lang === 'es' ? 'Sin calificación' : 'No rating'} />
                    <span className={`review-tag tag-${r.theme}`}>{lang === 'es' ? theme.es : theme.en}</span>
                    {r.verified && (
                      <span className="verified-badge"><Icon name="check" size={12} /> {t.reviews.verified}</span>
                    )}
                  </header>
                  <h2>{r.title}</h2>
                  <blockquote>{lang === 'es' ? r.bodyEs : r.body}</blockquote>
                  <div className="review-meta">
                    <span className="review-avatar">{r.author === 'Anonymous' ? 'A' : r.author.charAt(0)}</span>
                    <div>
                      <strong>{r.author === 'Anonymous' ? (lang === 'es' ? 'Cliente anónimo' : 'Anonymous customer') : r.author}</strong>
                      <small>{REVIEW_SOURCE} · {reviewDate(r.date, lang)}{r.location ? ` · ${r.location}` : ''}</small>
                    </div>
                    <a className="review-source-link" href={REVIEW_SOURCE_URL} target="_blank" rel="noreferrer">
                      {t.reviews.sourceLink} <Icon name="arrow" size={13} />
                    </a>
                  </div>
                  <p className="review-commit">
                    <strong>{t.reviews.ourFix}:</strong> {lang === 'es' ? theme.fixEs : theme.fixEn}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>{t.reviews.ctaTitle}</h2>
              <p>{t.reviews.ctaSub}</p>
            </div>
            <div className="cta-panel-actions">
              <Link to="/reclamos" className="btn btn-primary">{t.reviews.cta} <Icon name="arrow" size={17} /></Link>
              <a href={telHref} className="btn btn-outline"><Icon name="phone" size={16} /> {phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
