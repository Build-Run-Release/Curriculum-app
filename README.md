## Fullstack Mastery Curriculum App

Deep, not wide. A local-first, evidence-based learning system for fullstack web development.

This document explains:

- How to run the app locally.
- How to deploy it for real users.
- How to turn it into a paid learning platform.
- Where to improve the product next.

---

### 1. Run Locally

- **Install dependencies**

```bash
npm install
```

- **Start the app**

```bash
npm start
```

- Visit `http://localhost:3001` in your browser.

The curriculum content is defined in `curriculum/content.js` and initially seeded into a SQLite database in `database/curriculum.db`.

---

### 2. Production Deployment (High-Level)

This app is a classic Node + Express server with SQLite. To make it production-ready for other learners:

- **Choose hosting**
  - Simpler: a single Node server (e.g., Render, Railway, Heroku-style host, or a small VPS).
  - More advanced: containerize with Docker and host on a cloud provider.

- **Environment configuration**
  - Use environment variables for:
    - `PORT`
    - Any future secrets (API keys, Stripe keys, etc.).
  - Never commit secrets to git.

- **Database**
  - For low traffic, SQLite is fine; back up the `database` folder regularly.
  - For higher traffic or multiple app instances, migrate to Postgres or MySQL and port the schema.

- **Process management**
  - In a VPS setup, use a process manager (e.g., `pm2`) or systemd to keep the Node process running and auto-restart on crash.

---

### 3. Turning This Into a Paid Learning Platform

At a minimum, you’ll need:

- **User accounts**
  - Add sign-up / login with secure password hashing (bcrypt/argon2).
  - Associate progress (sessions, fatigue scores, notes) with a `user_id`.

- **Payment and access control**
  - Use a provider like Stripe:
    - Create products/plans (e.g., monthly, yearly, cohort-based).
    - Implement a checkout flow (Stripe Checkout or Payment Links).
    - Listen to webhooks to mark users as "paid" / "active subscription".
  - Gate access to:
    - Sessions beyond a free trial.
    - Certain phases or weeks.

- **Roles & admin**
  - Add an `is_admin` flag to users.
  - Build a simple admin dashboard to:
    - View user progress.
    - Manually grant access / comp accounts.
    - Inspect and update curriculum days without editing code.

- **Terms, privacy, and compliance**
  - Add basic Terms of Use and Privacy Policy pages.
  - Make it clear what data you collect (sessions, notes, emails) and how it’s used.

Suggested first paid version:

1. Keep only email/password auth + Stripe Checkout.
2. Offer the first **phase** free, lock later phases behind payment.
3. Track `paid_until` or `has_full_access` per user and guard routes in Express.

---

### 4. Product Improvements Before/After Launch

Focus on changes that help real learners and reduce your support burden:

- **UX & onboarding**
  - Add a "Start Here" page that explains how the curriculum is structured (phases, weeks, days).
  - Add a short "How to use this app" checklist on the dashboard.
  - Make the deep-dive session view mobile-friendly if it isn’t already.

- **Progress & motivation**
  - Add a simple progress bar per phase/week.
  - Show streaks or "sessions completed this week".
  - Email or in-app reminders for learners who haven’t studied in a few days.

- **Curriculum management**
  - Move hard-coded content from `content.js` into the database and expose:
    - An admin UI to edit day content with markdown.
    - Safe preview before publishing changes.

- **Data & analytics**
  - Track anonymized metrics:
    - Which days are started/completed.
    - Where learners tend to drop off.
  - Use this to refine or expand lessons over time.

- **Reliability & safety**
  - Add basic logging (requests, key errors) and error pages that don’t leak stack traces.
  - Rate-limit authentication and key APIs to reduce abuse.

---

### 5. How to Iterate Safely

When you change the curriculum or pricing:

1. **Test locally** – run through a full flow as a new learner: sign up, start a day, log a session, review progress.
2. **Use a staging environment** – mirror production with test data; try migrations and feature flags here first.
3. **Roll out gradually** – start with a small group of early users before broadly announcing big changes.

This approach keeps the app approachable for you as the author while making it trustworthy and usable for paying learners.

