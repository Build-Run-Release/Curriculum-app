const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'curriculum.db');

function initDatabase() {
    console.log('Initializing database (Drop and Recreate)');

    const db = new sqlite3.Database(DB_PATH, (err) => {
        if (err) {
            console.error('Error opening database:', err);
            return;
        }
        console.log('Connected to SQLite database');
    });

    // Read and execute schema
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    
    db.exec(schema, (err) => {
        if (err) {
            console.error('Error executing schema:', err);
            return;
        }
        console.log('Database schema created');
        
        // Seed with curriculum data
        seedCurriculum(db);
    });

    return db;
}

function seedCurriculum(db) {
    const curriculum = require('../curriculum/content');
    
    // Insert phases
    curriculum.phases.forEach((phase, idx) => {
        db.run(
            'INSERT INTO phases (id, name, order_num, duration_months) VALUES (?, ?, ?, ?)',
            [phase.id, phase.name, idx + 1, phase.duration]
        );
        
        // Insert months
        phase.months.forEach((month, mIdx) => {
            db.run(
                'INSERT INTO months (id, phase_id, name, order_num) VALUES (?, ?, ?, ?)',
                [month.id, phase.id, month.name, mIdx + 1]
            );
            
            // Insert weeks
            month.weeks.forEach((week, wIdx) => {
                db.run(
                    'INSERT INTO weeks (id, month_id, title, order_num, focus_area) VALUES (?, ?, ?, ?, ?)',
                    [week.id, month.id, week.title, wIdx + 1, week.focus],
                    function(err) {
                        if (err) {
                            console.error('Error inserting week:', err);
                            return;
                        }
                        
                        // Insert days
                        week.days.forEach((day, dIdx) => {
                            db.run(
                                `INSERT INTO days (id, week_id, name, day_type, title, content_markdown, 
                                 starter_code, solution_code, estimated_minutes, fatigue_ok, completed, order_num, resources) 
                                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                                [
                                    day.id, week.id, day.name, day.day_type, day.title,
                                    day.content_markdown, day.starter_code || null, day.solution || null,
                                    day.estimated_minutes, day.fatigue_ok ? 1 : 0, 0, dIdx + 1,
                                    JSON.stringify(day.resources || [])
                                ]
                            );
                        });
                        
                        // Insert flashcards for this week
                        if (week.flashcards) {
                            week.flashcards.forEach((card, cIdx) => {
                                // Calculate initial next_review_date (tomorrow)
                                const tomorrow = new Date();
                                tomorrow.setDate(tomorrow.getDate() + 1);
                                
                                db.run(
                                    `INSERT INTO flashcards (week_id, question, answer, code_context, next_review_date) 
                                     VALUES (?, ?, ?, ?, ?)`,
                                    [week.id, card.question, card.answer, card.code || null, tomorrow.toISOString().split('T')[0]]
                                );
                            });
                        }
                    }
                );
            });
        });
    });
    
    console.log('Curriculum data seeded');
    console.log('Database ready at:', DB_PATH);
}

// Ensure required tables exist when running against an existing DB (production-friendly).
// This is intentionally minimal and idempotent.
function ensureAuthTables(db) {
    db.exec(
        `
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            display_name TEXT,
            is_admin BOOLEAN DEFAULT 0,
            created_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS user_day_progress (
            user_id INTEGER NOT NULL,
            day_id INTEGER NOT NULL,
            completed BOOLEAN DEFAULT 0,
            completed_at TEXT,
            PRIMARY KEY (user_id, day_id)
        );

        CREATE TABLE IF NOT EXISTS password_reset_tokens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            token_hash TEXT NOT NULL,
            expires_at TEXT NOT NULL,
            used_at TEXT,
            created_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS mail_outbox (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            to_email TEXT NOT NULL,
            subject TEXT NOT NULL,
            body_text TEXT NOT NULL,
            meta_json TEXT,
            created_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS user_flashcards (
            user_id INTEGER NOT NULL,
            flashcard_id INTEGER NOT NULL,
            difficulty_rating REAL DEFAULT 0,
            stability REAL DEFAULT 0,
            retrievability REAL DEFAULT 0,
            last_reviewed TEXT,
            next_review_date TEXT,
            review_count INTEGER DEFAULT 0,
            PRIMARY KEY (user_id, flashcard_id)
        );
        `,
        () => {}
    );
}

module.exports = initDatabase;

// Run if called directly
if (require.main === module) {
    initDatabase();
}
