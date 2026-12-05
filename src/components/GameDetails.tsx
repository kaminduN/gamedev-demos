import type { GameEntry } from '../data/games';
import styles from './GameDetails.module.css';

function resolveImage(src: string): string {
  return /^https?:\/\//.test(src) ? src : `${import.meta.env.BASE_URL}${src}`;
}

export default function GameDetails({ game }: { game: GameEntry }) {
  const paragraphs = (game.longDescription ?? game.description)
    .split(/\n\s*\n/)
    .filter(Boolean);
  const howToPlay = (game.howToPlay ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const details = Object.entries(game.details ?? {});
  const controls = Object.entries(game.controls ?? {});

  return (
    <section className={styles.details}>
      <div className={styles.about}>
        <h2 className={styles.heading}>About this game</h2>
        {paragraphs.map((p, i) => (
          <p key={i} className={styles.paragraph}>
            {p}
          </p>
        ))}
        {howToPlay.length > 0 && (
          <div className={styles.howToPlay}>
            <h3 className={styles.subheading}>How to play</h3>
            {howToPlay.map((p, i) => (
              <p key={i} className={styles.paragraph}>
                {p}
              </p>
            ))}
          </div>
        )}
        {game.tags && game.tags.length > 0 && (
          <ul className={styles.tags}>
            {game.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {(details.length > 0 || controls.length > 0) && (
        <aside className={styles.facts}>
          {details.length > 0 && (
            <>
              <h3 className={styles.subheading}>Details</h3>
              <dl className={styles.list}>
                {details.map(([k, v]) => (
                  <div key={k} className={styles.row}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {controls.length > 0 && (
            <>
              <h3 className={styles.subheading}>Controls</h3>
              <dl className={styles.list}>
                {controls.map(([k, v]) => (
                  <div key={k} className={styles.row}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </aside>
      )}

      {game.screenshots && game.screenshots.length > 0 && (
        <div className={styles.screenshots}>
          <h3 className={styles.subheading}>Screenshots</h3>
          <div className={styles.gallery}>
            {game.screenshots.map((s) => (
              <a
                key={s}
                href={resolveImage(s)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={resolveImage(s)}
                  alt={`${game.title} screenshot`}
                  loading="lazy"
                  className={styles.shot}
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
