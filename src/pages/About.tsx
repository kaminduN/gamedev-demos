import { Link } from 'react-router-dom';
import { useTitle } from '../hooks/useTitle';
import styles from './About.module.css';

export default function About() {
  useTitle('About');

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.heading}>
          Game Development <span className={styles.accent}>Demos</span>
        </h1>
        <p className={styles.subtitle}>
          A collection of interactive game demos and experiments
        </p>
      </section>

      <section className={styles.section}>
        <h2>What's here</h2>
        <p>
          This site hosts playable demos of various game development projects.
          Each game runs directly in your browser&mdash;head over to the{' '}
          <Link to="/games">Games</Link> tab to try them out.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Who am I</h2>
        <p>
          Hi, I&rsquo;m Kamindu &mdash; a developer who loves building small,
          playable game prototypes. I have a background in software engineering and a passion for building games. 
          I use this site to share my experiments, game jam entries and learning projects.
        </p>
        <p>
          Im also open for opportunities for game development. If you have any questions or want to collaborate, feel free to contact me.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Links</h2>
        <ul className={styles.links}>
          <li>
            <a
              href="https://github.com/kaminduN"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://lk.linkedin.com/in/kamindu-nanayakkara"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://x.com/kamindun"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}
