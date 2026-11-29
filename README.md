# Job Tracker

A Kanban-style job application tracker built with **React** and **TypeScript**. Track every application from wishlist to offer, drag cards between stages, and see your response rate at a glance.

**Live demo:** https://issa0712.github.io/job-tracker/

![Job Tracker board](docs/screenshot.png)

## Features

- **Kanban board** with five stages: Wishlist, Applied, Interview, Offer and Rejected
- **Drag and drop** cards between columns, plus a "Move to" menu on every card so it works with a keyboard and screen readers
- **Add, edit and delete** applications in an accessible modal form with validation
- **Search and filter** by company, role, location, notes or work mode
- **Stats**: total applications, active applications, interviews and response rate
- **Saved in your browser** with localStorage, so nothing is lost on refresh
- **Responsive**: columns swipe sideways on mobile and sit side by side on desktop

## Tech

| Area | Choice |
| --- | --- |
| UI | React 19 with function components and hooks |
| Language | TypeScript in strict mode |
| State | `useReducer`-style reducer with typed actions, persisted by a generic `useLocalStorage<T>` hook |
| Styling | Plain CSS with BEM naming and custom properties |
| Testing | Vitest and React Testing Library (13 tests) |
| Build | Vite |
| Deploy | GitHub Actions to GitHub Pages |

## Project structure

```
src/
  types.ts                 Shared types: Status, JobApplication, Filters
  state/jobsReducer.ts     All updates to the list, as typed actions
  hooks/useLocalStorage.ts Generic hook that saves state to localStorage
  utils/jobs.ts            Filtering, grouping and stats (pure functions)
  utils/validate.ts        Form validation
  components/              Board, JobCard, JobForm, StatsBar, Toolbar
  data/sampleJobs.ts       Demo data (made-up companies)
```

## Accessibility

- Every card can be moved without a mouse using its "Move to" select
- Changes are announced to screen readers through a polite live region
- The form moves focus into the dialog, closes with Escape and returns focus afterwards
- Errors are linked to their fields with `aria-describedby`
- Visible focus styles and support for reduced motion

## Run it locally

```bash
npm install
npm run dev        # start the dev server
npm test           # run the tests
npm run build      # type-check and build for production
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes the site to GitHub Pages. In the repo settings, set **Pages → Source** to **GitHub Actions**.

If the repo isn't called `job-tracker`, change `base` in `vite.config.ts` to match.

---

Built by [Issa Mohamed](https://www.linkedin.com/in/issa-mohamed-64a80377/), front-end developer.
