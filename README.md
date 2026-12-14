# Course Student Portal

A clean, beginner-friendly Next.js (App Router) application that displays a **Student Directory** with student names, assigned courses, and enrollment statuses (`Enrolled` or `Pending`).

## Project Overview

- **Framework:** Next.js (App Router) with React and TypeScript
- **Styling:** Tailwind CSS using a navy blue, white, and light grey palette with green (`Enrolled`) and amber (`Pending`) status badges
- **Key Files:**
  - `app/layout.tsx` — Root layout containing the shared **Course Student Portal** header
  - `app/page.tsx` — Home page rendering the **Student Directory** heading and a responsive grid of student cards
  - `components/StudentCard.tsx` — Reusable, display-only card component typed with `StudentCardProps`

## Installation

1. Navigate to the project folder:

   ```bash
   cd student-portal
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Run Commands

- **Start the development server:**

  ```bash
  npm run dev
  ```

  Open [http://localhost:3000](http://localhost:3000) in your browser to view the portal.

- **Run TypeScript type checking:**

  ```bash
  npx tsc --noEmit
  ```

- **Run ESLint:**

  ```bash
  npm run lint
  ```

- **Build and run for production:**

  ```bash
  npm run build
  npm run start
  ```

## Components and Props (Simple Explanation)

- **Components** are reusable building blocks of UI in React. Instead of copying and pasting the same card HTML four times in `app/page.tsx`, we create one `StudentCard` component in `components/StudentCard.tsx` and reuse it for every student.
- **Props** (short for *properties*) are inputs passed from a parent component (`Home` in `app/page.tsx`) into a child component (`StudentCard`).
- In TypeScript, we define the allowed props using `StudentCardProps`:

  ```tsx
  export type StudentCardProps = {
    name: string;
    course: string;
    status: 'Enrolled' | 'Pending';
  };
  ```

  When `app/page.tsx` renders `<StudentCard name="Aisha Rahman" course="Full-Stack Web Development" status="Enrolled" />`, TypeScript checks that all three props are provided with the right types.
