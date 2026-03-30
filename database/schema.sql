-- Core curriculum structure
DROP TABLE IF EXISTS flashcard_reviews;
DROP TABLE IF EXISTS flashcards;
DROP TABLE IF EXISTS user_flashcards;
DROP TABLE IF EXISTS password_reset_tokens;
DROP TABLE IF EXISTS mail_outbox;
DROP TABLE IF EXISTS user_day_progress;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS days;
DROP TABLE IF EXISTS weeks;
DROP TABLE IF EXISTS months;
DROP TABLE IF EXISTS phases;
DROP TABLE IF EXISTS app_state;

CREATE TABLE phases (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    order_num INTEGER,
    duration_months INTEGER
);

CREATE TABLE IF NOT EXISTS months (
    id INTEGER PRIMARY KEY,
    phase_id INTEGER,
    name TEXT NOT NULL,
    order_num INTEGER,
    FOREIGN KEY (phase_id) REFERENCES phases(id)
);

CREATE TABLE IF NOT EXISTS weeks (
    id INTEGER PRIMARY KEY,
    month_id INTEGER,
    title TEXT NOT NULL,
    order_num INTEGER,
    focus_area TEXT,
    FOREIGN KEY (month_id) REFERENCES months(id)
);

CREATE TABLE IF NOT EXISTS days (
    id INTEGER PRIMARY KEY,
    week_id INTEGER,
    name TEXT NOT NULL, -- 'Sunday', 'Monday', etc.
    day_type TEXT, -- 'preview', 'worked_example', 'faded_guidance', 'review', 'independent', 'integration'
    title TEXT,
    content_markdown TEXT,
    starter_code TEXT,
    solution_code TEXT,
    estimated_minutes INTEGER,
    fatigue_ok BOOLEAN DEFAULT 1,
    completed BOOLEAN DEFAULT 0,
    order_num INTEGER,
    resources TEXT, -- JSON string of {label, url}
    FOREIGN KEY (week_id) REFERENCES weeks(id)
);

-- Users (for multi-learner platform)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    display_name TEXT,
    is_admin BOOLEAN DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
);

-- Per-user day progress (do NOT mark days completed globally)
CREATE TABLE IF NOT EXISTS user_day_progress (
    user_id INTEGER NOT NULL,
    day_id INTEGER NOT NULL,
    completed BOOLEAN DEFAULT 0,
    completed_at TEXT,
    PRIMARY KEY (user_id, day_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (day_id) REFERENCES days(id)
);

-- User progress tracking
CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    day_id INTEGER,
    date TEXT,
    fatigue_before INTEGER CHECK(fatigue_before BETWEEN 1 AND 10),
    fatigue_after INTEGER CHECK(fatigue_after BETWEEN 1 AND 10),
    duration_minutes INTEGER,
    completed BOOLEAN DEFAULT 0,
    notes TEXT,
    code_submitted TEXT,
    struggle_areas TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (day_id) REFERENCES days(id)
);

-- Spaced repetition flashcards (FSRS-inspired)
CREATE TABLE IF NOT EXISTS flashcards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    week_id INTEGER,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    code_context TEXT,
    difficulty_rating REAL DEFAULT 0, -- 0-5, FSRS parameter
    stability REAL DEFAULT 0, -- FSRS: how well memory is established
    retrievability REAL DEFAULT 0, -- FSRS: probability of recall
    last_reviewed TEXT,
    next_review_date TEXT,
    review_count INTEGER DEFAULT 0,
    FOREIGN KEY (week_id) REFERENCES weeks(id)
);

-- Per-user flashcard schedule (so learners don't affect each other)
CREATE TABLE IF NOT EXISTS user_flashcards (
    user_id INTEGER NOT NULL,
    flashcard_id INTEGER NOT NULL,
    difficulty_rating REAL DEFAULT 0,
    stability REAL DEFAULT 0,
    retrievability REAL DEFAULT 0,
    last_reviewed TEXT,
    next_review_date TEXT,
    review_count INTEGER DEFAULT 0,
    PRIMARY KEY (user_id, flashcard_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (flashcard_id) REFERENCES flashcards(id)
);

-- Review history for FSRS algorithm
CREATE TABLE IF NOT EXISTS flashcard_reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    flashcard_id INTEGER,
    reviewed_date TEXT,
    rating INTEGER CHECK(rating BETWEEN 1 AND 4), -- 1=again, 2=hard, 3=good, 4=easy
    FOREIGN KEY (flashcard_id) REFERENCES flashcards(id)
);

-- App state
CREATE TABLE IF NOT EXISTS app_state (
    key TEXT PRIMARY KEY,
    value TEXT
);

-- Password reset (email will be stored in local outbox)
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used_at TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Local mail outbox (no external email provider required)
CREATE TABLE IF NOT EXISTS mail_outbox (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    to_email TEXT NOT NULL,
    subject TEXT NOT NULL,
    body_text TEXT NOT NULL,
    meta_json TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insert initial state
INSERT OR IGNORE INTO app_state (key, value) VALUES 
('current_week_id', '1'),
('current_phase', 'Phase 1: Foundation'),
('start_date', '2026-03-23');
