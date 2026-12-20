// Everything you'll want to update lives here: links, backup videos, the main project.
// Edit this file and the whole site updates.

export const site = {
  year: '2026',
  // Used to load new videos and projects automatically.
  youtubeChannelId: 'UCw1PPzhIbzy4mTu26E8aaNQ',
  githubUser: 'oktoramadhan',
  name: 'Okto Ramadhan',
  shortName: 'Okto',
  tagline: 'Cycling, life updates and the things I build.',
  description:
    'Okto Ramadhan is a vlogger and web developer documenting cycling, university life and the projects he builds. Open for collaborations and freelance web work.',
  location: 'Indonesia',
  // Business email used by the "Email me" and "Copy email" buttons.
  email: 'oktorochan10@gmail.com',
  availability: 'Open for collaborations and freelance projects',
  replyTime: 'I reply within 2 days',
  // Where the "DM on Instagram" buttons go: your Instagram profile (visitors tap Message there).
  dm: 'https://www.instagram.com/oktoramadhan1/',
  socials: {
    youtube: { label: 'YouTube', handle: '@oktoramadhan1', url: 'https://www.youtube.com/@oktoramadhan1' },
    instagram: { label: 'Instagram', handle: '@oktoramadhan1', url: 'https://www.instagram.com/oktoramadhan1' },
    github: { label: 'GitHub', handle: 'oktoramadhan', url: 'https://github.com/oktoramadhan' },
  },
};

// New uploads appear on their own (see src/lib/youtube.ts). This list only does two jobs:
// 1) give a video a nicer topic and tags by its `id` (the 11-character code after watch?v= or /shorts/)
// 2) act as a backup if YouTube can't be reached.
export type Video = {
  id: string;
  title: string;
  kind: 'short' | 'video';
  topic: string;
  views?: string;
  year: string;
  tags: string[]; // scrolling skill tags on the homepage work cards
};
export const videos: Video[] = [
  {
    id: 'wxg4Vo-8fQM',
    title: 'Kegiatan Mahasiswa Kupu-kupu Semester 3',
    kind: 'video',
    topic: 'Life updates',
    views: '8:07',
    year: '2026',
    tags: ['Vlog', 'Campus life', 'Filming', 'Editing', 'Storytelling', 'YouTube'],
  },
  {
    id: 'y6diWuBIFO8',
    title: 'How to get 3D animated ASCII art in your terminal',
    kind: 'video',
    topic: 'Projects',
    views: '1.7K views',
    year: '2026',
    tags: ['Tutorial', 'Terminal', 'ASCII art', 'Screen recording', 'Editing', 'YouTube'],
  },
  {
    id: 'QNDKw9HkYoE',
    title: 'Porsche edit',
    kind: 'short',
    topic: 'Edits',
    views: '597 views',
    year: '2026',
    tags: ['Short', 'Cars', 'Editing', 'Color grading', 'Sound design', 'Instagram Reels'],
  },
  {
    id: 'VZd5DcPnAuI',
    title: 'Termas de Río Hondo 1:37.678, MotoGP 25',
    kind: 'video',
    topic: 'Gaming',
    views: '1:47',
    year: '2026',
    tags: ['Gaming', 'MotoGP 25', 'Hot lap', 'Racing', 'Editing', 'YouTube'],
  },
];

export const topics = [
  {
    name: 'Cycling',
    text: 'Rides, routes, gear and the slow climb to getting faster.',
  },
  {
    name: 'Life updates',
    text: 'University, freelancing and what a normal week actually looks like.',
  },
  {
    name: 'Projects',
    text: 'Apps and websites I build, from first idea to shipped release.',
  },
];

export const project = {
  name: 'JalokDuitNow',
  summary: 'A desktop money tracker that turns saving into a game.',
  repo: 'https://github.com/oktoramadhan/jalokduitnow',
  version: '1.1.0',
  stack: ['Java 21', 'JavaFX', 'Maven', 'Jackson', 'JUnit 5', 'GitHub Actions'],
  platforms: 'Windows and macOS',
  problem:
    'Most finance apps feel like homework. People log expenses for a week, then stop. I wanted tracking money to feel closer to keeping a streak in a game.',
  approach: [
    {
      title: 'Make the habit the reward',
      text: 'XP, levels, daily streaks with freeze tokens, badges and weekly quests reward the act of logging, not just saving.',
    },
    {
      title: 'Keep data on the device',
      text: 'No account and no server. Everything is stored locally, and data only leaves the computer when the user presses share.',
    },
    {
      title: 'Let people shape it',
      text: 'Custom columns, categories with icons, monthly budgets and savings goals, so it fits how each person thinks about money.',
    },
    {
      title: 'Never lose a record',
      text: 'Daily automatic backups, JSON export, CSV export and restore with a preview and a safety backup first.',
    },
  ],
  features: [
    'Income and expense tracking with search and filters',
    'Dashboard with pie and bar charts',
    'XP, levels, streaks, badges and weekly quests',
    'Monthly reports shareable to WhatsApp',
    'Budget alerts and reminders with quiet hours',
    'Light and dark themes',
    'Installers built for Windows (.msi) and macOS (.dmg)',
    'Tested on Ubuntu, Windows and macOS in CI',
  ],
};

// The written case study shown on the Dev page for the featured project. Edit the text here.
export const caseStudy = {
  context:
    'JalokDuitNow is a personal money tracker for the desktop, written in Java 21 and JavaFX for Windows and macOS. It is also a working showcase of object-oriented design: inheritance, polymorphism, generics, collections, file IO and multithreading all have a real job in it.',
  problem:
    'Most finance apps feel like homework. People log expenses for a week, then stop. A tracker is only useful if it is used, so the real problem is keeping the habit alive, not drawing charts.',
  // Each challenge is paired with the solution that answered it.
  challenges: [
    {
      challenge: 'People quit tracking after a week.',
      solution: 'A game loop on top of the ledger: XP, levels, daily streaks with freeze tokens, badges and weekly quests that reward the act of logging.',
    },
    {
      challenge: 'Money data is private.',
      solution: 'Everything lives in JSON files on the user’s own computer. No account, no server. The only thing that leaves is a pre-filled WhatsApp message when they press share.',
    },
    {
      challenge: 'One bad write or restore could wipe months of records.',
      solution: 'Atomic saves (write a temp file, then move), a .bak copy of every file, a daily automatic backup, and restore with a preview and a safety backup first.',
    },
    {
      challenge: 'Streaks and quests depend on the clock, which is hard to test.',
      solution: 'One injected Clock for the whole app and a scheduler that takes its wait as a parameter, so tests run any day or midnight instantly.',
    },
    {
      challenge: 'Non-developers need to install it on two systems.',
      solution: 'jpackage builds a .msi and a .dmg, and GitHub Actions tests on Ubuntu, Windows and macOS, then attaches the installers to each release.',
    },
  ],
  // What happens, step by step, when you log an expense.
  flow: {
    title: 'Logging an expense',
    steps: [
      { title: 'You add it', text: 'The form checks the amount, category and your custom columns.', code: 'TransactionActions' },
      { title: 'Saved safely', text: 'The ledger stores it and an auto-save writes it to disk 300 ms later.', code: 'FinanceService, AutoSaveService' },
      { title: 'Event published', text: 'A TransactionAdded event goes on the bus. The ledger knows nothing about the game.', code: 'GameEventBus' },
      { title: 'Game reacts', text: 'XP is awarded, the streak updates, quests and badges are checked.', code: 'GameService' },
      { title: 'You see it', text: 'XP, level-up, streak and badge events pop up as toasts.', code: 'GameToasts' },
    ],
    startup: 'On launch: read the theme, build the services, load data (columns and categories first, because transactions point at them), catch up the streak with the clock, then start the midnight scheduler, reminders and the daily backup.',
    ship: 'Shipping: push a v tag, tests run on three systems, the .msi and .dmg are built, and both are attached to the GitHub release.',
  },
  // Top to bottom: each layer only depends on the ones below it.
  layers: [
    { name: 'UI', text: 'JavaFX views, dialogs, sidebar and toasts', code: 'MainApp, DashboardView, ReportView' },
    { name: 'Services', text: 'The rules: ledger, game, categories, reminders, backups', code: 'FinanceService, GameService' },
    { name: 'Domain', text: 'Plain objects with inheritance and polymorphism', code: 'Transaction, Quest, Achievement, Reminder' },
    { name: 'Storage', text: 'JSON files, DTOs and safe file swapping', code: 'JsonRepository, FileSwapper' },
  ],
  sideNotes: [
    { name: 'Event bus', text: 'A typed, synchronous bus connects the ledger to the game without either knowing the other.' },
    { name: 'Threads', text: 'The JavaFX thread runs the logic. Daemon threads handle auto-save, the midnight scheduler, reminders and exports, and report back through Platform.runLater.' },
    { name: 'Data folder', text: 'Everything is under ~/.jalokduitnow: JSON files, .bak copies and a backups folder.' },
  ],
  tech: [
    { name: 'Java 21', role: 'Language' },
    { name: 'JavaFX 21', role: 'Desktop UI' },
    { name: 'Maven', role: 'Build and profiles' },
    { name: 'Jackson', role: 'JSON storage' },
    { name: 'Ikonli', role: 'Material icons' },
    { name: 'JUnit 5', role: 'Tests' },
    { name: 'jpackage', role: '.msi and .dmg installers' },
    { name: 'GitHub Actions', role: 'CI on 3 systems and releases' },
  ],
  takeaways: [
    { title: 'Design around the habit', text: 'Rewarding the act of logging matters more than any chart.' },
    { title: 'Decouple with events', text: 'Because the ledger only publishes events, new badges and quests never touched finance code.' },
    { title: 'Treat data as precious', text: 'Atomic writes, backups and previews before anything destructive cost more thought than the features.' },
    { title: 'Inject time', text: 'Passing the clock in made streaks and midnight rollovers easy to test.' },
    { title: 'Shipping is part of the product', text: 'Installers and automated builds took as much care as the code.' },
  ],
};

// Work and teaching experience, newest first. Shown on the Experience page.
export const experience = [
  {
    role: 'Teaching Assistant, Programming Concepts',
    org: 'Department of Informatics, Universitas Sebelas Maret Surakarta',
    place: 'Central Java',
    period: 'Sep. 2026 to present',
    summary:
      'I help run the lab side of Programming Concepts, a first C programming course, working with students directly every week.',
    stats: [
      { value: '2', label: 'lab classes' },
      { value: '73', label: 'students supported' },
    ],
    points: [
      'Assist in teaching 2 lab classes of the Programming Concepts course, supporting 73 students.',
      'Guide students through C programming exercises and help them debug their code.',
      'Grade assignments, prepare lab materials, and administer practical exams.',
    ],
    skills: ['C programming', 'Debugging', 'Teaching', 'Grading', 'Lab preparation', 'Practical exams'],
    certificate: {
      image: '/experience/sertifikat-asisten-konsep-pemrograman.jpg',
      pdf: '/experience/sertifikat-asisten-konsep-pemrograman.pdf',
      title: 'Teaching assistant certificate',
      text: 'Issued by the Head of Lab FATISDA, Faculty of Information Technology and Data Science, under Dean’s Decree No. 1249/UN27.12/TA.00.00/2026, for the 2026/2027 odd semester. Signed electronically with a BSrE certificate; the QR code on it verifies the document.',
    },
  },
];

export const devServices = [
  { name: 'Landing pages', text: 'A fast one-page site for a product, event or campaign.' },
  { name: 'Creator and personal sites', text: 'Portfolios like this one, built to turn visitors into contacts.' },
  { name: 'Small business websites', text: 'Clear pages, contact forms and the basics done right.' },
];
