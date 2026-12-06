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
   * For itch.io, leave this as the public game page and set `itchEmbedId`.
   */
  externalUrl?: string;
  /**
   * itch.io HTML upload id. The Play page iframes
   * `https://itch.io/embed-upload/<id>` — the public `*.itch.io` page cannot
   * be framed. Copy the id from Edit game → Distribute → Embed game
   * (`src="https://itch.io/embed-upload/12345"`).
   * `width` / `height` are the game viewport; the embed bar is added on top.
   * `externalUrl` stays the public page for “Open in new tab”.
   */
  itchEmbedId?: string | number;
  /**
   * When true with `externalUrl`, the Games card opens that URL in a new tab
   * instead of navigating to the Play page. Default (false/omitted) keeps the
   * iframe Play experience.
   */
  openInNewTab?: boolean;
  /** Longer write-up shown on the game page. Separate paragraphs with a blank line. */
  longDescription?: string;
  /** How to play, shown on the game page. Separate paragraphs with a blank line. */
  howToPlay?: string;
  /** Short labels, e.g. ['Puzzle', 'Phaser 3', '2D']. */
  tags?: string[];
  /** Image paths relative to `public/` (e.g. 'games/pong/shot1.png') or absolute URLs. */
  screenshots?: string[];
  /** Key/value facts, e.g. { Engine: 'Phaser 3', Platform: 'Web' }. */
  details?: Record<string, string>;
  /** Controls help, e.g. { 'Move': 'Arrow keys', 'Jump': 'Space' }. */
  controls?: Record<string, string>;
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
  //   slug: 'hosted-demo',
  //   title: 'Hosted Demo',
  //   description: 'Playable build hosted on another site.',
  //   thumbnail: 'games/hosted-demo/thumb.png',
  //   externalUrl: 'https://example.com/games/hosted-demo/',
  //   width: 800,
  //   height: 600,
  // },
  //
  // Example — itch.io HTML embed (public page in externalUrl, upload id for the iframe):
  // {
  //   slug: 'itch-demo',
  //   title: 'Itch Demo',
  //   description: 'Playable build embedded from itch.io.',
  //   thumbnail: 'games/itch-demo/thumb.png',
  //   externalUrl: 'https://username.itch.io/itch-demo',
  //   itchEmbedId: '12345',
  //   width: 640,
  //   height: 360,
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
    slug: 'late_bell',
    title: 'Late Bell',
    description: 'You overslept on final exam morning run to catch the bus before it pulls away. 2D side-scrolling arcade parkour runner',
    thumbnail: 'games/late_bell/thumb.png', 
    externalUrl: 'https://kamindun.itch.io/late-bell',
    itchEmbedId: '21136414',
    width: 640,
    height: 360,
    howToPlay: 'How to Play\n\n' +
    'Move: A / D or Left or Right Arrow keys\n' +
    'Jump (variable height): Space, W, or Up Key\n'+
    'Start run: any move or jump key (from the title screen)\n'+
    'Restart: R (anytime, including results)\n'+
    'Mute: M\n'+
    'Originally designed for Keyboard. Use settings to toggle to onscreen controls\n',
    details: { Engine: 'Phaser 4', Platform: 'Web' },
    tags: ['Phaser 4', '2D', 'Play Expo 2026', 'Game Jam', 'Runner', 'Side Scroller'],
  },
  {
    slug: 'fuseline',
    title: 'Fuse Line',
    description: 'Draw the fuse ignite the room, Puzzle game',
    thumbnail: 'games/fuseline/thumb.png', 
    externalUrl: 'https://kamindun.itch.io/fuse-line',
    itchEmbedId: '19697501',
    width: 640,
    height: 360,
    details: { Engine: 'Phaser 4', Platform: 'Web' },
    tags: ['Puzzle', 'Phaser 4', '2D', 'LevelZero', 'Game Jam'],
  },
  {
    slug: 'temper_runner',
    title: 'Temper Runner',
    description: 'Endless runner where your anger is the boss. Survive. Score. Don\'t lose your temper.',
    thumbnail: 'games/temper_runner/thumb.png', 
    externalUrl: 'https://kamindun.itch.io/temper-runner',
    itchEmbedId: '18737805',
    width: 1024,
    height: 768,
  },
  {
    slug: 'boxfomer',
    title: 'Boxfomer',
    description: 'Geometric puzzle platformer',
    thumbnail: 'games/boxfomer/thumb.png',
    longDescription: 'Boxformer is a tight, geometric puzzle platformer built around one idea: your body is the puzzle. ',
    externalUrl: 'https://kamindun.itch.io/boxfomer',
    itchEmbedId: '18511078',
    width: 640,
    height: 360,
  },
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
    longDescription:
      'A classic pong game built with Phaser 3.\n\nPlay against the computer and try to keep the ball in play.',
    tags: ['Arcade', 'Phaser 3', '2D'],
    details: { Engine: 'Phaser 3', Platform: 'Web' },
    controls: { Move: 'Arrow keys' },
    // screenshots: ['games/pong/shot1.png', 'games/pong/shot2.png'],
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
    slug: 'aerotow',
    title: 'AeroTow',
    description: 'Coming soon — stay tuned for this aerial towing demo.',
    comingSoon: true,
  },
];
