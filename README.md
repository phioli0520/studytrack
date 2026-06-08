# StudyTrack — Student Assignment Planner

A lightweight web app for university students to track assignments, deadlines, and per-subject progress. Built for **Assignment 4** of *Introduction to AI Programming* (2026 Spring).

**Live demo:** https://studytrack-[project-id].vercel.app
*(update this with your actual Vercel URL after deployment)*

---

## Overview

StudyTrack helps students manage overlapping assignment deadlines across multiple courses. It is structured around the academic workflow — subject-based organization, deadline urgency visualization, and progress tracking — rather than being a generic to-do list.

No account or backend is required. All data is stored locally in the browser via `localStorage`.

## Main Features

- **Assignment registration** — add a title, subject, due date, priority, and notes
- **Deadline dashboard** — all assignments sorted by due date with a color-coded D-day badge
- **Completion tracking** — check off assignments; completed items move to a separate section
- **Subject filter** — view assignments for a single course
- **Per-subject progress bars** — see your completion rate for each subject
- **Assignment detail modal** — click an assignment to view full details
- **Browser persistence** — data is saved with `localStorage` and survives page reloads

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

## Project Structure

```
studytrack/
├── app/
│   ├── layout.js          # Root layout + navbar/footer
│   ├── page.js            # Home (landing page)
│   ├── globals.css        # Global styles + Tailwind
│   ├── dashboard/page.js  # Main dashboard
│   ├── add/page.js        # Add assignment form
│   └── about/page.js      # About page
├── components/
│   ├── Navbar.js          # Top navigation
│   ├── AssignmentCard.js  # Single assignment item
│   └── ProgressBar.js     # Per-subject progress bar
├── lib/
│   ├── useAssignments.js  # localStorage state hook
│   └── dday.js            # D-day calculation utilities
└── ...config files
```

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:3000
```

To create a production build:

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com/) and import the GitHub repository.
3. Vercel auto-detects Next.js — no extra configuration needed.
4. Click **Deploy**. Your live URL will be generated automatically.

## License

Created for educational purposes as a course assignment.
