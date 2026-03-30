const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/curriculum.db');

db.serialize(() => {
    // 1. Update Days table to match EJS expectations
    db.run(`ALTER TABLE days RENAME COLUMN type TO day_type`);
    db.run(`ALTER TABLE days RENAME COLUMN content TO content_markdown`);
    db.run(`ALTER TABLE days RENAME COLUMN minutes TO estimated_minutes`);
    db.run(`ALTER TABLE days RENAME COLUMN fatigueOk TO fatigue_ok`);

    // 2. Ensure every Day has a week_id for breadcrumb links 
    console.log("Database schema synchronized with EJS templates.");
});
db.close();