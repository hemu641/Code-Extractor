
export const INCLUDED_EXTENSIONS = [
  '.java', '.py', '.js', '.ts', '.vue', '.jsx', '.tsx',
  '.html', '.htm', '.jsp',
  '.css', '.scss', '.less',
  '.xml', '.yml', '.yaml', '.properties',
  '.json',
  '.md'
];

export const EXCLUDED_DIRS = [
  'node_modules',
  'target',
  '.git',
  '.svn',
  'dist',
  'build',
  '.idea',
  '.vscode',
  '__pycache__',
  'venv',
  '.next',
  '.nuxt',
  'out'
];

export const EXCLUDED_FILES = [
  'package-lock.json',
  'yarn.lock',
  'pnpm-lock.yaml',
  '.DS_Store',
  'Thumbs.db'
];

// 软著通常一页约 50 行
export const LINES_PER_PAGE = 50;
export const MAX_TOTAL_PAGES = 60;
export const SUBMISSION_PAGES = 30; // 前30后30
