import { NavLink, Outlet } from 'react-router-dom';
import { games } from '../data/games';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <NavLink to="/" className={styles.logo}>
            Gamedev Demos
          </NavLink>
          <nav className={styles.nav}>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${styles.tab} ${isActive ? styles.active : ''}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/games"
              className={({ isActive }) =>
                `${styles.tab} ${isActive ? styles.active : ''}`
              }
            >
              Games
            </NavLink>
          </nav>
        </div>
      </header>
      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Games</h2>
          <ul className={styles.sidebarList}>
            {games.map((game) => (
              <li key={game.slug}>
                <NavLink
                  to={`/play/${game.slug}`}
                  className={({ isActive }) =>
                    `${styles.sidebarLink} ${isActive ? styles.active : ''}`
                  }
                >
                  {game.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </aside>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
