// Shared game data: the threats (enemies) and the defenses (towers / moves).
// Both Tower Defense and Adventure mode read from here, so every threat
// teaches the same real-world lesson no matter which mode you play.

const THREATS = {
  phisher: {
    name: 'Phisher',
    plural: 'Phishers',
    emoji: '🎣',
    kind: 'Phishing',
    short: 'A fake message trying to get you to click a link or give away your login',
    hp: 70,
    speed: 70,      // pixels per second
    reward: 4,      // bytes you earn for stopping it
    damage: 1,      // data you lose if it reaches the core
    weakTo: 'linkcheck',
    fact: 'Phishing messages pretend to be someone you trust, like a bank, a game or a friend, to trick you into clicking a fake link or typing your password.',
    spot: 'Pressure to act fast ("Act NOW!"), prizes you never entered for, and links that don\'t match the real website.',
    defense: 'Hover over links before you click, and go to websites by typing the address yourself.',
  },
  cracker: {
    name: 'Password Cracker',
    plural: 'Password Crackers',
    emoji: '🔓',
    kind: 'Password attack',
    short: 'Someone trying to guess or steal their way into your account',
    hp: 270,
    speed: 40,
    reward: 8,
    damage: 2,
    weakTo: 'twofa',
    fact: 'Hackers use programs that guess millions of passwords, and they try passwords leaked from one site on all your other accounts.',
    spot: 'Login alerts you didn\'t cause, or password reset emails you never asked for.',
    defense: 'Use long, different passwords for each account, and turn on 2-step verification so a password alone isn\'t enough.',
  },
  worm: {
    name: 'Malware Worm',
    plural: 'Malware Worms',
    emoji: '🐛',
    kind: 'Malware',
    short: 'A download, file or app that secretly infects your device',
    hp: 38,
    speed: 100,
    reward: 2,
    damage: 1,
    weakTo: 'update',
    fact: 'Malware hides in "free" downloads, game cheats, mods and fake apps, then spreads and steals info from your device.',
    spot: 'Free versions of paid games, cheat tools, pop-ups saying your device is infected, and apps from outside official stores.',
    defense: 'Keep your device and apps updated, and only download from official app stores.',
  },
  catfish: {
    name: 'Catfish',
    plural: 'Catfish',
    emoji: '🎭',
    kind: 'Catfish',
    short: 'A fake person pretending to be someone else to win your trust',
    hidden: true,   // towers can't hit it until it's scanned or a Verify Beacon reveals it
    hp: 100,
    speed: 60,
    reward: 6,
    damage: 2,
    weakTo: 'verify',
    fact: 'Catfish make fake profiles that look like friendly people your age to win your trust, then ask for photos, personal info or money.',
    spot: 'New accounts with few posts, photos that look too perfect, refusing video calls, and pushing you to move to a private app.',
    defense: 'Check who people really are, never share private info with online-only friends, and tell a trusted adult if something feels off.',
  },
  // The boss every 10th wave. It isn't in scans or the Threat Index; boss.js gives it its own fight.
  ransomware: {
    name: 'Ransomware Boss',
    plural: 'Ransomware Bosses',
    emoji: '👾',
    kind: 'Ransomware',
    short: 'Malware that locks your files and demands money',
    boss: true,
    hp: 3000,
    speed: 18,
    reward: 60,
    damage: 99,     // if it reaches the core, all your data is locked
    weakTo: 'update',
    fact: 'Ransomware locks (encrypts) your files and demands money to unlock them. It often sneaks in through attachments, fake downloads and out-of-date software.',
    spot: 'Surprise attachments, files ending in .exe, and pop-ups demanding payment.',
    defense: 'Back up your files, keep your devices updated, don\'t open surprise attachments, and never pay a ransom.',
  },
  // The final boss of Levels mode (level 100). It has 3 phases and only asks the hardest questions (boss.js).
  omega: {
    name: 'Omega Ransomware',
    plural: 'Omega Ransomware',
    emoji: '☠️',
    kind: 'Ransomware',
    short: 'The ultimate ransomware: it steals, locks and spreads',
    boss: true,
    final: true,
    hp: 11000,
    speed: 16,
    reward: 500,
    damage: 99,
    weakTo: 'update',
    fact: 'Modern ransomware gangs sneak in, hide for days, delete backups, steal data and only then lock everything, threatening to leak what they stole.',
    spot: 'Unexpected logins, "Enable content" documents, fake decryptors and backups that suddenly go missing.',
    defense: 'Keep offline backups, use a normal (not admin) account, never enable macros in surprise documents, disconnect infected devices fast and never pay.',
  },
};

const TOWERS = {
  linkcheck: {
    name: 'Link Checker',
    emoji: '🔍',
    habit: 'Hover before you click',
    cost: 50,
    damage: 12,
    rate: 0.45,     // seconds between shots
    range: 110,
    color: '#ff2e4d',
  },
  twofa: {
    name: '2FA Lock',
    emoji: '🔐',
    habit: 'Turn on 2-step verification',
    cost: 75,
    damage: 45,
    rate: 1.4,
    range: 125,
    color: '#ffd23f',
  },
  update: {
    name: 'Update Patch',
    emoji: '🔄',
    habit: 'Keep your software updated',
    cost: 60,
    damage: 10,
    rate: 1.0,
    range: 100,
    splash: 55,     // hits every threat this close to the target
    color: '#7cff6b',
  },
  verify: {
    name: 'Verify Beacon',
    emoji: '📡',
    habit: 'Check who you\'re really talking to',
    cost: 70,
    damage: 8,
    rate: 0.6,
    range: 105,
    reveals: true,  // unmasks disguised threats in range so every tower can hit them
    color: '#c58bff',
  },
};
