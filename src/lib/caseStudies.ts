// The written case study for each project on the Dev page, keyed by the project's slug (its lowercase name).
// Every project uses the same sections: context, problem, challenges and solutions, system flow, architecture,
// tech stack, features and key takeaways. To give a new project the full treatment, add an entry here.

export type FlowNode = {
  id: string;
  lane: number; // column, 0 is the left-most lane
  row: number; // row, 1 is the top
  kind: 'start' | 'step' | 'decision' | 'store';
  title: string;
  lines: string[];
};
export type FlowEdge = { from: string; to: string; label?: string; dashed?: boolean; route?: 'v' | 'h' | 'hv' };

export type CaseStudy = {
  context: string;
  problem: string;
  challenges: { challenge: string; solution: string }[];
  flow: {
    title: string; // what the flowchart follows, e.g. "Logging an expense"
    lanes: string[];
    nodes: FlowNode[];
    edges: FlowEdge[];
    notes: string[];
  };
  layers: { name: string; text: string; code: string }[];
  sideNotes: { name: string; text: string }[];
  tech: { name: string; role: string }[];
  features: string[];
  takeaways: { title: string; text: string }[];
};

const jalokduitnow: CaseStudy = {
  context:
    'JalokDuitNow is a personal money tracker for the desktop, written in Java 21 and JavaFX for Windows and macOS. It is also a working showcase of object-oriented design: inheritance, polymorphism, generics, collections, file IO and multithreading all have a real job in it.',
  problem:
    'Most finance apps feel like homework. People log expenses for a week, then stop. A tracker is only useful if it is used, so the real problem is keeping the habit alive, not drawing charts.',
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
  flow: {
    title: 'Logging an expense',
    lanes: ['User', 'UI (JavaFX)', 'Services', 'Event bus and game', 'Disk (JSON)'],
    nodes: [
      { id: 'tap', lane: 0, row: 1, kind: 'start', title: 'Taps “Add expense”', lines: ['fills in the form'] },
      { id: 'valid', lane: 1, row: 2, kind: 'decision', title: 'Form valid?', lines: [] },
      { id: 'err', lane: 0, row: 2, kind: 'step', title: 'Sees an error', lines: ['fixes it and retries'] },
      { id: 'add', lane: 2, row: 3, kind: 'step', title: 'FinanceService', lines: ['stores the transaction'] },
      { id: 'refresh', lane: 1, row: 4, kind: 'step', title: 'Views refresh', lines: ['listeners redraw the list'] },
      { id: 'bus', lane: 3, row: 4, kind: 'step', title: 'GameEventBus', lines: ['TransactionAdded'] },
      { id: 'save', lane: 4, row: 4, kind: 'store', title: 'AutoSaveService', lines: ['writes after 300 ms', '.tmp, move, .bak'] },
      { id: 'game', lane: 3, row: 5, kind: 'step', title: 'GameService', lines: ['awards XP, streak'] },
      { id: 'check', lane: 3, row: 6, kind: 'step', title: 'Quests and badges', lines: ['checks and unlocks'] },
      { id: 'toast', lane: 1, row: 6, kind: 'step', title: 'GameToasts', lines: ['XP, level up, badge'] },
      { id: 'done', lane: 0, row: 7, kind: 'start', title: 'Sees the result', lines: ['toast and new totals'] },
    ],
    edges: [
      { from: 'tap', to: 'valid', label: 'submit' },
      { from: 'valid', to: 'err', label: 'no', route: 'h' },
      { from: 'valid', to: 'add', label: 'yes' },
      { from: 'add', to: 'refresh', label: 'notify' },
      { from: 'add', to: 'bus', label: 'event' },
      { from: 'add', to: 'save', label: 'save', dashed: true },
      { from: 'bus', to: 'game' },
      { from: 'game', to: 'check' },
      { from: 'game', to: 'save', label: 'game.json', dashed: true, route: 'hv' },
      { from: 'check', to: 'toast', label: 'events', route: 'h' },
      { from: 'toast', to: 'done' },
      { from: 'refresh', to: 'done', dashed: true },
    ],
    notes: [
      'On launch: read the theme, build the services, load data (columns and categories first, because transactions point at them), catch up the streak with the clock, then start the midnight scheduler, reminders and the daily backup.',
      'Shipping: push a v tag, tests run on three systems, the .msi and .dmg are built, and both are attached to the GitHub release.',
    ],
  },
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
  takeaways: [
    { title: 'Design around the habit', text: 'Rewarding the act of logging matters more than any chart.' },
    { title: 'Decouple with events', text: 'Because the ledger only publishes events, new badges and quests never touched finance code.' },
    { title: 'Treat data as precious', text: 'Atomic writes, backups and previews before anything destructive cost more thought than the features.' },
    { title: 'Inject time', text: 'Passing the clock in made streaks and midnight rollovers easy to test.' },
    { title: 'Shipping is part of the product', text: 'Installers and automated builds took as much care as the code.' },
  ],
};

const hantudoo: CaseStudy = {
  context:
    'Hantudoo is a keyboard-first outliner for tasks: a desktop app for macOS, Windows and Linux, built with Tauri 2 and React. Lists live on your own computer and the app updates itself from GitHub Releases.',
  problem:
    'Tasks are naturally nested, but most to-do apps give you a flat list and a mouse. Breaking a task into steps, folding it away and zooming back out should take a keystroke, not a trip through menus.',
  challenges: [
    {
      challenge: 'Deep lists get overwhelming.',
      solution: 'Three zoom levels (⌘↓ in, ⌘↑ out): a framed task, an outline and a map of every list. Folding with ⌘. and a focus mode that hides everything but the list.',
    },
    {
      challenge: 'Tags, links and counts should look rich while you edit plain text.',
      solution: 'Each row is a transparent textarea laid over a styled mirror of the same text, so #tags, links and counts like 1/3 render inline as you type.',
    },
    {
      challenge: 'A keyboard-first app is hard to learn.',
      solution: 'A few obvious keys (Return for a new task, Tab to nest) and ⌘K, which shows every shortcut. Ctrl replaces ⌘ on Windows and Linux.',
    },
    {
      challenge: 'Mistakes and lost lists.',
      solution: 'Immer snapshots give undo and redo, SQLite stores the lists on disk, and a daily backup keeps the last 30. Lists also import and export as .todo or Markdown checkboxes.',
    },
    {
      challenge: 'One app, three systems, and updates people actually get.',
      solution: 'Tauri builds for all three. Signed updates come from GitHub Releases, one-line install scripts skip security prompts, and GitHub Actions adds the Windows and Linux files to each release.',
    },
  ],
  flow: {
    title: 'Editing a task',
    lanes: ['You', 'React UI', 'Zustand store', 'Tauri (Rust)', 'Disk (SQLite)'],
    nodes: [
      { id: 'key', lane: 0, row: 1, kind: 'start', title: 'Presses ↩ or Tab', lines: ['new task or nest it'] },
      { id: 'row', lane: 1, row: 2, kind: 'step', title: 'Row editor', lines: ['catches the key'] },
      { id: 'store', lane: 2, row: 3, kind: 'step', title: 'Zustand store', lines: ['applies the change'] },
      { id: 'snap', lane: 2, row: 4, kind: 'step', title: 'Immer snapshot', lines: ['for undo and redo'] },
      { id: 'render', lane: 1, row: 4, kind: 'step', title: 'React re-renders', lines: ['tags, links, counts'] },
      { id: 'invoke', lane: 3, row: 4, kind: 'step', title: 'Tauri command', lines: ['invoke() saves the list'] },
      { id: 'db', lane: 4, row: 4, kind: 'store', title: 'SQLite', lines: ['rusqlite writes', 'hantudoo.db'] },
      { id: 'backup', lane: 4, row: 5, kind: 'store', title: 'Daily backup', lines: ['last 30 kept'] },
      { id: 'see', lane: 0, row: 5, kind: 'start', title: 'Sees the update', lines: ['instantly, no wait'] },
    ],
    edges: [
      { from: 'key', to: 'row', label: 'keydown' },
      { from: 'row', to: 'store', label: 'action' },
      { from: 'store', to: 'snap' },
      { from: 'store', to: 'render', label: 'state' },
      { from: 'store', to: 'invoke', label: 'save', dashed: true },
      { from: 'invoke', to: 'db', route: 'h', dashed: true },
      { from: 'db', to: 'backup', dashed: true },
      { from: 'render', to: 'see' },
    ],
    notes: [
      'On launch: load your lists from SQLite, then run a quiet update check. If a new version exists, an “Update to x.y.z” button appears in the status bar.',
      'Shipping: bump the version, build the Mac app and publish a GitHub release. Actions then builds the Windows installer and Linux files and adds them, plus latest.json, so installed apps can update themselves.',
    ],
  },
  layers: [
    { name: 'UI', text: 'React 19 and TypeScript: rows, outline, every-list map, modals', code: 'Row, Outline, EveryList' },
    { name: 'State', text: 'One store holds the document, with snapshots for undo and redo', code: 'store.ts, Zustand, Immer' },
    { name: 'Shell', text: 'Tauri 2 in Rust: native window, menu and storage commands', code: 'src-tauri/src/lib.rs' },
    { name: 'Storage', text: 'SQLite on disk, daily backups, .todo and Markdown files', code: 'rusqlite, model/todo.ts' },
  ],
  sideNotes: [
    { name: 'Inline rich text', text: 'A transparent textarea sits over a styled mirror, so you edit plain text while tags and links render.' },
    { name: 'Zoom levels', text: 'Every list, outline, list and framed task. The same data, four ways to look at it.' },
    { name: 'Browser mode', text: 'npm run dev runs the UI alone in a browser with data in localStorage, which makes UI work quick.' },
  ],
  tech: [
    { name: 'Tauri 2', role: 'Desktop shell (Rust)' },
    { name: 'React 19', role: 'UI' },
    { name: 'TypeScript', role: 'Language' },
    { name: 'Vite', role: 'Dev server and bundler' },
    { name: 'Zustand', role: 'State store' },
    { name: 'Immer', role: 'Undo and redo snapshots' },
    { name: 'SQLite', role: 'Storage via rusqlite' },
    { name: 'GitHub Actions', role: 'Windows and Linux builds' },
  ],
  features: [
    'Nested tasks with inline tags, links and counts',
    'Three zoom levels and a focus mode',
    'Sidebar or tabs layout',
    'Five palettes, light and dark',
    '⌘K sheet that shows every shortcut',
    'Import and export as .todo or Markdown checkboxes',
    'Daily backups, the last 30 kept',
    'Signed self-updates for macOS, Windows and Linux',
  ],
  takeaways: [
    { title: 'Every action needs one obvious key', text: 'Keyboard-first only works when the common moves are short and the rest are one ⌘K away.' },
    { title: 'One text, two views', text: 'Editing a plain textarea while showing a styled mirror kept typing fast and the rendering rich.' },
    { title: 'Snapshots make undo easy', text: 'Treating every change as a new immutable state turned undo and redo into a list.' },
    { title: 'Build the updater early', text: 'Signed updates from GitHub Releases mean fixes reach people without them doing anything.' },
    { title: 'One codebase, three systems', text: 'Tauri kept the app small, but each platform’s installer and security prompt still needed care.' },
  ],
};

export const caseStudies: Record<string, CaseStudy> = { jalokduitnow, hantudoo };
