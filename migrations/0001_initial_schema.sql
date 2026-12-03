-- Cloudflare D1 (SQLite) Initial Schema untuk SKD CPNS & Live Quiz (Mode Kahoot)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT,
  google_id TEXT UNIQUE,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'user', -- 'admin' | 'user'
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER NOT NULL,
  question_text TEXT NOT NULL,
  image_url TEXT,
  question_type TEXT NOT NULL DEFAULT 'single', -- 'single' | 'multiple'
  options TEXT NOT NULL,                        -- JSON array
  correct_answers TEXT NOT NULL,                -- JSON array
  points INTEGER NOT NULL DEFAULT 10,
  explanation TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_questions_category_id ON questions(category_id);

CREATE TABLE IF NOT EXISTS simulations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 90,
  token TEXT,
  passing_score INTEGER NOT NULL DEFAULT 300,
  start_time TEXT,
  end_time TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  randomize_questions INTEGER NOT NULL DEFAULT 1,
  created_by INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS simulation_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  simulation_id INTEGER NOT NULL,
  question_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (simulation_id, question_id),
  FOREIGN KEY (simulation_id) REFERENCES simulations(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_sim_questions_sim_id ON simulation_questions(simulation_id);

CREATE TABLE IF NOT EXISTS exam_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  category_id INTEGER,
  simulation_id INTEGER,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  total_questions INTEGER NOT NULL DEFAULT 0,
  correct_answers_count INTEGER NOT NULL DEFAULT 0,
  score REAL NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'in_progress', -- 'in_progress' | 'completed'
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  FOREIGN KEY (simulation_id) REFERENCES simulations(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_user_status ON exam_sessions(user_id, status);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_sim ON exam_sessions(simulation_id, status);

CREATE TABLE IF NOT EXISTS exam_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_session_id INTEGER NOT NULL,
  question_id INTEGER NOT NULL,
  question_order INTEGER NOT NULL DEFAULT 1,
  selected_answers TEXT, -- JSON array nullable
  is_doubtful INTEGER NOT NULL DEFAULT 0,
  is_correct INTEGER NOT NULL DEFAULT 0,
  points_earned INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (exam_session_id) REFERENCES exam_sessions(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_exam_answers_session ON exam_answers(exam_session_id, question_order);

CREATE TABLE IF NOT EXISTS live_quiz_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic TEXT NOT NULL DEFAULT 'Umum',
  question_text TEXT NOT NULL,
  image_url TEXT,
  question_type TEXT NOT NULL DEFAULT 'single', -- 'single' | 'multiple' | 'true_false'
  options TEXT NOT NULL,                        -- JSON array
  correct_answers TEXT NOT NULL,                -- JSON array
  time_limit INTEGER NOT NULL DEFAULT 20,
  explanation TEXT,
  created_by INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_lq_questions_topic ON live_quiz_questions(topic);

CREATE TABLE IF NOT EXISTS live_quiz_rooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  pin_code TEXT NOT NULL UNIQUE,
  host_id INTEGER NOT NULL,
  time_per_question INTEGER NOT NULL DEFAULT 20,
  status TEXT NOT NULL DEFAULT 'lobby', -- 'lobby' | 'question' | 'reveal' | 'leaderboard' | 'finished'
  current_question_index INTEGER NOT NULL DEFAULT 0,
  question_started_at TEXT,
  question_ids TEXT NOT NULL,           -- JSON array of live_quiz_question IDs
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (host_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS live_quiz_participants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  live_quiz_room_id INTEGER NOT NULL,
  user_id INTEGER,
  nickname TEXT NOT NULL,
  avatar TEXT NOT NULL DEFAULT '🚀',
  total_score INTEGER NOT NULL DEFAULT 0,
  current_streak INTEGER NOT NULL DEFAULT 0,
  max_streak INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (live_quiz_room_id, user_id),
  FOREIGN KEY (live_quiz_room_id) REFERENCES live_quiz_rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_lq_participants_room ON live_quiz_participants(live_quiz_room_id, total_score DESC);

CREATE TABLE IF NOT EXISTS live_quiz_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  live_quiz_room_id INTEGER NOT NULL,
  live_quiz_participant_id INTEGER NOT NULL,
  question_id INTEGER NOT NULL,
  question_index INTEGER NOT NULL,
  selected_answers TEXT,
  is_correct INTEGER NOT NULL DEFAULT 0,
  response_time_ms INTEGER NOT NULL DEFAULT 0,
  base_points INTEGER NOT NULL DEFAULT 0,
  streak_bonus INTEGER NOT NULL DEFAULT 0,
  points_earned INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (live_quiz_participant_id, question_index),
  FOREIGN KEY (live_quiz_room_id) REFERENCES live_quiz_rooms(id) ON DELETE CASCADE,
  FOREIGN KEY (live_quiz_participant_id) REFERENCES live_quiz_participants(id) ON DELETE CASCADE,
  FOREIGN KEY (question_id) REFERENCES live_quiz_questions(id) ON DELETE CASCADE
);
