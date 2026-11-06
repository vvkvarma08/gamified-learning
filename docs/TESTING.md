# LearnPulse - Manual Test Checklist & Verification Guide

This document outlines the step-by-step verification checklist for **LearnPulse for School**, covering the three role tiers (Admin, Teacher, Student) and curriculum features.

---

## 1. Environment & Setup Verification
- [ ] Ensure `.env.local` contains valid Supabase credentials (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
- [ ] Apply database migrations in `supabase/migrations/`, including `202610100004_roles_activity.sql`.
- [ ] Verify automated suites:
  - `npm test` -> 14/14 tests pass.
  - `npm run validate-bank` -> 50 modules, 1,000 questions pass.
  - `npm run build` -> Clean Next.js production build succeeds without errors.

---

## 2. Authentication & Role Enforcement Tests

### A. Student Account Workflow
1. Navigate to `/auth`.
2. Select the **Student** tab.
3. Click "Create an Account" and register a new student with Name, Email, and Password.
4. Verify user defaults to `student` role in `profiles`.
5. Sign in as Student:
   - Verify redirection to `/courses` (Subjects page).
   - Attempting to visit `/admin` routes should redirect back to `/profile` with `admin_required` error notice.
   - Attempting to visit `/teacher` routes should redirect back to `/profile` with `teacher_required` error notice.
6. Attempt to log in with Student credentials on the **Admin** tab:
   - Should fail with: *"Access denied: This account does not have Administrator privileges."*
7. Attempt to log in with Student credentials on the **Teacher** tab:
   - Should fail with: *"Access denied: This account is registered as a Student. Only an administrator can promote an account to Teacher."*

### B. Teacher Account Workflow
1. Navigate to `/auth`.
2. Select the **Teacher** tab.
3. Attempting to register via Teacher tab registers an account with `requested_role: 'teacher'`.
4. Log in as an approved Teacher:
   - Navigates to `/profile`.
   - Verify Teacher Portal badge appears.
   - Verify the **"My Students"** table is populated with only students (Name, Email, Last active, Total active time, Modules bloomed, Average quiz score).
   - Verify teachers **CANNOT** see administrator accounts or fellow teachers in the table.
   - Click a student row -> Verify the **Activity Timeline** modal opens, displaying their logged events.

### C. Administrator Account Workflow
1. Navigate to `/auth`.
2. Select the **Admin** tab.
3. Sign in using the designated admin email: `vvkvarma.cps@gmail.com`.
4. Verify redirection to `/profile` displaying the **School Administrator Dashboard**.
5. Test the **Users Table** tab:
   - Verify all users appear with Name, Email, Category (Student/Teacher/Admin), Last Active, Total Active Hours.
   - Search filter by name or email.
   - Filter chips: "All Roles", "Students", "Teachers".
   - Locate a Student account -> Click `Change → Teacher`.
   - Confirm in the dialog modal -> Verify the role updates in `profiles`, and entries are written to `role_changes` and `activity_log`.
   - Verify the Admin row has a `Protected` tag and cannot be changed or demoted.
6. Test the **Activity Feed** tab:
   - View real-time activity events (`login`, `page_view`, `video_click`, `notes_read`, `game_played`, `quiz_attempt`, `quiz_passed`, `role_changed`).
   - Filter by event type dropdown and search by user.
7. Test the **Website Usage** tab:
   - Verify the 7-day Daily Active Learning Hours chart renders cleanly via `recharts`.
   - Verify the Active Time Leaderboard ranks users by active hours.

---

## 3. Curriculum & 4-Tab Learning Experience

### A. Subjects Page (`/courses`)
- [ ] Verify Class 5/6/7 switcher is completely hidden; site presents a single unified set of content based on Class 6.
- [ ] Verify the 5 core school subjects are displayed:
  1. Mathematics
  2. Science
  3. English
  4. Social Studies
  5. Computer Basics
  *(Plus optional programming extensions if enabled).*
- [ ] Verify Telugu subject is completely removed from subjects, filters, and library.
- [ ] Verify the language switcher is removed (English only).

### B. Module Page TABS (`/learn/[id]`)
Navigate to any module (e.g., `/learn/maths-m1` or `/learn/english-m1`):
1. **Tab Bar Accessibility**:
   - Tab bar has `role="tablist"` with 4 distinct tabs: `1. Learn`, `2. Description`, `3. Game`, `4. Exam / Quiz`.
   - Touch targets are at least 44px for tablet/mobile accessibility.
   - Arrow keys (`ArrowLeft`, `ArrowRight`) cycle between tabs smoothly.
2. **Tab 1: Learn**:
   - Prominent "Start Learning ▶" button opens YouTube video in new tab (`target="_blank" rel="noopener noreferrer"`).
   - Clicking marks the module's lecture watched and illuminates the "Water" drop (💧).
   - Embedded video player displays when valid embed URL is present.
3. **Tab 2: Description**:
   - Single clean scrollable guide (no pagination).
   - "Read to Me" text-to-speech button reads notes aloud.
   - "Mark as Read ☀️" button illuminates the "Sunlight" badge.
   - Teach-Back Buddy challenge allows typing or voice recognition to practice explaining.
4. **Tab 3: Game**:
   - Interactive game launches via `GameShell`.
   - Verify 20-minute daily game limit timer is displayed and enforced.
   - Verify English courses feature riddle-style games.
   - Completing a game logs `game_played` and records sunlight progress.
5. **Tab 4: Exam / Quiz**:
   - Displays clear pass mark: **75% (8 out of 10 questions correct)**.
   - "Start Module Quiz" opens `/quiz/[id]`.
   - Scoring 8/10 or higher blooms the plant (🌸).

---

## 4. Digital Library (`/library`)
- [ ] Header links directly to National Digital Library of India (NDLI).
- [ ] All resource cards point to NDLI search URLs (`https://ndl.iitkgp.ac.in/result?q=...`).
- [ ] Subject pills allow filtering by Mathematics, Science, English, Social Studies, Computer Basics.
- [ ] All external links open with `target="_blank" rel="noopener noreferrer"`.

---

## 5. Active Heartbeat & Telemetry Tracking
- [ ] Open a page and leave the tab visible:
  - Every 30 seconds, a heartbeat is sent to `/api/heartbeat`.
  - Active time accumulates in `site_sessions.active_seconds`.
  - User's `profiles.last_seen_at` updates.
- [ ] Switching away from tab or remaining idle for >75s pauses heartbeat accumulation.
- [ ] Offline fallback: active seconds accumulate locally in `localStorage` under `learnpulse_active_seconds`.
