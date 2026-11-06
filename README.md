# LearnPulse for School 🌱🌸

LearnPulse for School is a joyful, adaptive learning platform designed for school students.

Built as a **magical garden**, learning waters plants (videos & notes), games provide sunlight (interactive game mechanics), and passing the concept quiz causes flowers to bloom! The child experiences growing a thriving garden rather than being graded with technical scores or stressful deficit language.

---

## 🌸 Key Features

- **Magical Garden Metaphor**:
  - Each subject is a garden, each topic is a plant with 3 stages: *Sprouting Seed* 🌱, *Growing Nicely* 🌿, and *Bloomed & Strong* 🌸.
  - Zero deficit language: no words like *fail*, *weak*, *poor*, *probability*, or *BKT*. Uses encouraging phrases: *not yet*, *growing*, *strong*, *try again*, *superpower*, *next adventure*.
- **English-Only Focus**:
  - Clear, accessible English language learning journey across all navigation, curriculum, games, quizzes, and resources.
- **5 Core School Subjects**:
  - Mathematics, Science, English, Social Studies, and Computer Basics (10 modules each, 50 modules total).
  - Buddy characters: Numi the Owl 🦉 (Maths), Sparky the Squirrel 🐿️ (Science), Pip the Parrot 🦜 (English), Tara the Turtle 🐢 (Social), Byte the Robot 🤖 (Computers).
- **Interactive Game Engine**:
  - 11 reusable game templates (Match Pairs, Memory Flip, Sort Bins, Order It, Letter Builder, Balance Scale, Label Picture, True/False Runner, Mystery Detective, Sentence Maker, Block Puzzle).
  - Pointer/drag-and-drop with tap-to-select fallbacks for phone touchscreens (min 44px tap targets).
  - Non-punitive design: kind hints, retry loops, sound toggle, and star ratings.
- **20-Minute Daily Game Time Limit**:
  - Configurable `GAME_MINUTES_PER_DAY = 20`.
  - Sand-glass timer counts active play time (pauses after 30s idle or hidden tab).
  - 10-minute 20-second eye-break reminder screen.
  - 20-minute daily game lock offering unlimited reading, Bloom Quizzes, and Library exploration.
  - Optional hashed Parent PIN (`1234`) unlocking 10 bonus minutes.
- **Child-Friendly Concept Quizzes**:
  - 10 questions per quiz (6 MCQ, 2 True/False, 2 Fill-in-the-blank tap tiles).
  - Pass mark 75% ("Plant bloomed! 🌸" or "Almost there, let's water it again! 🌱"). Round up: requires 8/10 to bloom.
  - Mistake Detective stories powered by `whyWrong` explanations.
- **My Growth (Performance) Page**:
  - Celebratory top banner, My Superpowers, My Next Adventures, My Garden status grid, My Week in a Picture chart, and Web Speech "Read my report".
- **AI Helper & Teach-Back Buddy**:
  - Safety-first middle-school AI helper with Web Speech audio and strict content safety guardrails.
  - Interactive Teach-Back audio/text evaluations awarding 1–3 stars and soft mastery progress.
- **Verified Open Digital Library**:
  - Integrated with National Digital Library of India (NDLI), NCERT, and open educational repositories with `rel="noopener noreferrer"`.
- **Friendly Garden Badges**:
  - First Seed 🌱, Water Hero 💧, Game Explorer 🎮, Teach-Back Star ⭐, Detective 🔍, and Garden Keeper 🌸 without streaks or competitive leaderboards.

---

## 🛡️ DPDP & Child Safety Compliance (Digital Personal Data Protection)

LearnPulse for School is strictly engineered for child privacy:
1. **Data Minimization**: Only collects first name, and optional parent email or class code. Adult demographic fields are stripped and prevented by database schemas.
2. **Zero Commercial Ads or Tracking**: No third-party ad networks, tracking pixels, or external embeds.
3. **Parental Consent & Controls**: Optional 4-digit Parent PIN allows parents to supervise screen time.
4. **Child-Safe Offline Fallback**: All modules, games, and quizzes function smoothly offline or when Supabase keys are not configured.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS & Vanilla CSS (phone-first, 360px+ responsive, rounded fonts, 44px+ tap targets)
- **Database & Auth**: Supabase PostgreSQL with Row Level Security (RLS)
- **Data Validation**: Zod schema validation across all module game data
- **Audio & Speech**: Browser Web Speech API (SpeechSynthesis & SpeechRecognition)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 20 or higher
- npm

### 2. Install & Configure
```bash
npm install
cp .env.example .env.local
```

### 3. Database Migrations (Supabase)
Apply the migrations in `supabase/migrations/`:
- `202609300001_initial.sql` — Core schema and catalog
- `202610100002_game_time.sql` — Daily game time tracking table with RLS
- `202610100003_dpdp_school_profiles.sql` — DPDP school student profiles
- `202610100004_roles_activity.sql` — User roles and activity tracking

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the magical garden.

---

## 🧪 Testing & Validation

```bash
# Run unit tests (child report, game time, quiz grading, Zod game data)
npm test

# Validate 1,000 school questions across 50 modules
npm run validate-bank

# Check all external educational library hyperlinks
npm run check-links

# Build production bundle
npm run build
```
