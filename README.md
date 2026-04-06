# ClosestCare

A digital wellness platform for older adults, combining validated cognitive assessments and brain training activities in an accessible, multilingual interface.

## Features

- **Cognitive Assessments** — Five validated clinical screening instruments (MMSE, MoCA, Mini-Cog, Trail Making Test, Boston Naming Test) with scored results and interpretation guidance. Supports a Practice Mode for familiarisation.
- **Cognitive Training** — Eight gamified activities (crossword, sudoku, word scramble, word search, math challenge, number memory, number patterns, quick tap) with multiple difficulty levels.
- **Physical Activities** — A library of exercise routines organized by category (cardio, strength, flexibility, balance, dance), duration, and difficulty.
- **Multilingual** — Full support for English, Portuguese (Brazil), and Portuguese (Portugal).
- **Accessible** — Font size controls, skip links, ARIA labels, keyboard navigation, and responsive design.

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app redirects automatically to your locale (e.g., `/en/`).

```bash
# Production build
npm run build
npm run start

# Lint
npm run lint
```

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** Radix UI primitives
- **Internationalization:** next-intl
- **Icons:** Lucide React

## Documentation

See [DOCUMENTATION.md](./DOCUMENTATION.md) for full project documentation covering architecture, modules, internationalization, and accessibility.
