import { Link } from 'react-router-dom';
import type { GameEntry } from '../data/games';
import styles from './GameCard.module.css';

function resolveAssetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

function cardContent(game: GameEntry, thumbUrl: string | undefined) {
  return (
    <>
      <div
        className={styles.thumb}
        style={
          thumbUrl ? { backgroundImage: `url(${thumbUrl})` } : undefined
        }
      >
        {!thumbUrl && <span className={styles.placeholder}>🎮</span>}
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{game.title}</h3>
          {game.comingSoon && (
            <span className={styles.soonBadge} aria-label="Coming soon">
              Soon
            </span>
          )}
          {!game.comingSoon && game.itchEmbedId != null && (
            <span className={styles.externalBadge} aria-label="Embedded from itch.io">
              itch.io
            </span>
          )}
          {!game.comingSoon && game.itchEmbedId == null && game.externalUrl && (
            <span
              className={styles.externalBadge}
              aria-label={
                game.openInNewTab
                  ? 'Opens in a new tab'
                  : 'External game'
              }
            >
              {'External'}
            </span>
          )}
        </div>
        <p className={styles.desc}>{game.description}</p>
      </div>
    </>
  );
}

export default function GameCard({ game }: { game: GameEntry }) {
  const thumbUrl = game.thumbnail
    ? resolveAssetUrl(game.thumbnail)
    : undefined;

  const openExternally =
    !game.comingSoon && !!game.externalUrl && !!game.openInNewTab;

  if (openExternally) {
    return (
      <a
        href={game.externalUrl}
        className={styles.card}
        target="_blank"
        rel="noopener noreferrer"
      >
        {cardContent(game, thumbUrl)}
      </a>
    );
  }

  return (
    <Link to={`/play/${game.slug}`} className={styles.card}>
      {cardContent(game, thumbUrl)}
    </Link>
  );
}
