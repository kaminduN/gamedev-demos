export interface GameEntry {
  slug: string;
  title: string;
  description: string;
  thumbnail?: string;
  /** Native width of the game canvas — used for aspect ratio. Defaults to 800. */
  width?: number;
  /** Native height of the game canvas — used for aspect ratio. Defaults to 600. */
  height?: number;
  /**
   * When true, the Play page loads `public/games/_coming-soon/index.html` with
   * this game’s title / optional message until `public/games/<slug>/index.html` exists.
   */
  comingSoon?: boolean;
  /** Shown on the coming-soon page; falls back to a default blurb if omitted. */
  comingSoonMessage?: string;
  /**
   * Absolute URL (https://…) to load in the Play iframe instead of
   * `public/games/<slug>/index.html`. Ignored when `comingSoon` is true.
   * Prefer sites that allow embedding (no `X-Frame-Options: DENY`).
   */
  externalUrl?: string;
  /**
   * When true with `externalUrl`, the Games card opens that URL in a new tab
   * instead of navigating to the Play page. Default (false/omitted) keeps the
   * iframe Play experience.
   */
  openInNewTab?: boolean;
}

export const games: GameEntry[] = [
  // Example — local build:
  // {
  //   slug: 'space-shooter',
  //   title: 'Space Shooter',
  //   description: 'A classic space shooter built with Phaser 3.',
  //   thumbnail: 'games/space-shooter/thumb.png',
  //   width: 800,
  //   height: 600,
  // },
  //
  // Example — hosted elsewhere (iframe on Play page):
  // {
  //   slug: 'itch-demo',
  //   title: 'Itch Demo',
  //   description: 'Playable build hosted on another site.',
  //   thumbnail: 'games/itch-demo/thumb.png',
  //   externalUrl: 'https://example.com/games/itch-demo/',
  //   width: 800,
  //   height: 600,
  // },
  //
  // Example — open external URL directly from the Games card:
  // {
  //   slug: 'itch-demo-tab',
  //   title: 'Itch Demo (new tab)',
  //   description: 'Opens the host site in a new browser tab.',
  //   thumbnail: 'games/itch-demo/thumb.png',
  //   externalUrl: 'https://example.com/games/itch-demo/',
  //   openInNewTab: true,
  // },
  {
    slug: 'brick_breaker',
    title: 'Brick Breaker',
    description: 'A classic brick breaker game built with Phaser 3.',
    thumbnail: 'games/brick_breaker/thumb.png',
    width: 800,
    height: 600,
  },
  {
    slug: 'pong',
    title: 'Pong',
    description: 'A classic pong game built with Phaser 3.',
    thumbnail: 'games/pong/thumb.png',
    width: 800,
    height: 600,
  },
  {
    slug: 'catch_the_egg',
    title: 'Catch the Egg',
    description: 'A classic catch the egg game built with Phaser 3.',
    thumbnail: 'games/catch_the_egg/thumb.png',
    width: 800,
    height: 600
  },
  {
    slug: 'tic_tac_toe',
    title: 'Tic Tac Toe',
    description: 'A basic tic tac toe game built with Phaser 3.',
    thumbnail: 'games/tic_tac_toe/thumb.png',
    width: 800,
    height: 600
  },
  {
    slug: 'memory_match',
    title: 'Memory Match',
    description: 'A Memory card matching game',
    thumbnail: 'games/memory_match/thumb.png',
    width: 800,
    height: 600
  },
  {
    slug: 'boxfomer',
    title: 'boxfomer',
    description: 'A puzzle platformer game',
    thumbnail: 'games/boxfomer/thumb.png',
    width: 800,
    height: 600
  },
  {
    slug: 'temper_runner',
    title: 'Temper Runner',
    description: 'Endless runner where your anger is the boss. Survive. Score. Don\'t lose your temper.',
    thumbnail: 'games/temper_runner/thumb.png', 
    externalUrl: 'https://kamindun.itch.io/temper-runner',
    openInNewTab: true
  },
  {
    slug: 'aerotow',
    title: 'AeroTow',
    description: 'Coming soon — stay tuned for this aerial towing demo.',
    comingSoon: true,
  },
];
