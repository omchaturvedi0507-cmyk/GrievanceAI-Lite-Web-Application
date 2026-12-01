# GrievanceAI Lite

A simple, clean, and functional public complaint management system built with React, Vite, and Tailwind CSS. It helps citizens submit grievances, automatically detects repeated complaints using keyword matching, and allows administrators to track and update complaint statuses.

## Features

- **Home Page**: Project introduction, live grievance counts, **Get Started**, and **Login** navigation.
- **Demo Login**: One-click **Demo User** (`user@grievanceai.demo` / `demo123`) and **Demo Admin** (`admin@grievanceai.demo` / `admin123`) access without complex registration.
- **User Dashboard**: Submit complaints (`Name`, `Complaint Title`, `Category`, `Location`, `Description`), filter submitted complaints, and persist data in `localStorage`.
- **Duplicate Complaint Detection**: Real-time keyword matching against existing complaints with clear alerts when similar complaints exist.
- **Admin Dashboard**: View total, pending, in-progress, and resolved counts; monitor **Repeated Complaint Categories**; search/filter complaints; and update statuses inline.

## Tech Stack

- React 19
- Vite 6
- Tailwind CSS 4
- Browser `localStorage` (no external backend or paid APIs required)

## Local Setup

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

1. Push the contents of the `grievanceai-lite` folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the framework preset as **Vite** (`npm run build`, output directory `dist` — already configured in `vercel.json`).
4. No environment variables are required. Click **Deploy**.
