# ClosestCare — Project Documentation

> A digital wellness platform for older adults integrating validated cognitive assessments and brain training activities.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Motivation & Problem Statement](#2-motivation--problem-statement)
3. [Target Users](#3-target-users)
4. [System Architecture](#4-system-architecture)
5. [Technology Stack](#5-technology-stack)
6. [Application Modules](#6-application-modules)
   - 6.1 [Home Page](#61-home-page)
   - 6.2 [Cognitive Assessment Instruments](#62-cognitive-assessment-instruments)
   - 6.3 [Cognitive Training Activities](#63-cognitive-training-activities)
   - 6.4 [Physical Activities](#64-physical-activities)
7. [Internationalization](#7-internationalization)
8. [Accessibility](#8-accessibility)
9. [Project Structure](#9-project-structure)
10. [Running the Project](#10-running-the-project)

---

## 1. Project Overview

**ClosestCare** (v0.1.0 — Beta) is a web-based platform designed to support healthy ageing. It brings together two pillars of elderly wellness — cognitive health and physical activity — into a single, accessible interface, available in English, Portuguese (Brazil), and Portuguese (Portugal).

The platform targets **older adults** who interact directly with the activities and assessments, as well as **healthcare professionals** who may use assessment results to support clinical decisions.

---

## 2. Motivation & Problem Statement

Cognitive decline is a major concern in ageing populations. Early detection, sustained cognitive stimulation, and physical activity are well-established interventions to delay or mitigate decline. However, existing tools tend to be fragmented: validated screening instruments exist in clinical settings but are not easily accessible for home use; cognitive training apps exist but are disconnected from clinical assessments.

ClosestCare addresses this gap by combining:

- **Validated clinical screening instruments** (MMSE, MoCA, Mini-Cog, Trail Making, Boston Naming) in a self-administered digital format.
- **Gamified cognitive training** (crossword, sudoku, word scramble, number memory, etc.) to encourage daily engagement.
- **Physical activity guidance** structured by category, difficulty, and duration.

---

## 3. Target Users

| Profile | Description |
|---|---|
| **Older Adults (60+)** | Primary end users who perform assessments and engage with training activities independently or with assistance. |
| **Healthcare Professionals** | Clinicians or researchers who use the assessment results to support clinical decisions. |

---

## 4. System Architecture

ClosestCare is a **client-rendered single-page application** built on Next.js 15 with the App Router. It follows a component-based architecture where pages are composed of reusable, self-contained UI components.

```
Browser
  └── Next.js App Router (locale-aware routing)
        ├── Server Components  → layout, metadata, i18n provider
        └── Client Components  → interactive pages, games, assessments
              ├── Pages (src/app/[locale]/...)
              ├── Components (src/components/...)
              ├── Lib (game generators, pdf export, scoring)
              └── Config (assessment definitions)
```

**Routing** is locale-prefixed (`/en/`, `/pt-BR/`, `/pt-PT/`) and handled by `next-intl` middleware. All content strings are externalized in `messages/` JSON files per locale, ensuring no hardcoded language in component logic.

**State management** uses React built-in hooks (`useState`, `useEffect`, `useMemo`, `useCallback`). There is no external state library — filtering, search, and game state are managed locally within each page or component.

---

## 5. Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js | 15.3.1 |
| UI Library | React | 19.0.0 |
| Language | TypeScript | 5 |
| Styling | Tailwind CSS | 4 |
| Component Primitives | Radix UI | various |
| Icons | Lucide React | 0.503.0 |
| Internationalization | next-intl | 4.1.0 |
| Charts | Recharts | 3.2.1 |
| Animations | Framer Motion | 12.9.2 |
| Date Utilities | date-fns | 4.1.0 |
| PDF Export | (custom via pdf-export.ts) | — |
| Build Tooling | Turbopack (Next.js) | — |

---

## 6. Application Modules

### 6.1 Home Page

The landing page (`/`) introduces the platform with two main benefit areas:

- **Physical Health** — structured exercise routines.
- **Cognitive Function** — brain training and clinical screening tools.

It provides direct navigation to the main activity areas (physical and cognitive) and is fully localized.

---

### 6.2 Cognitive Assessment Instruments

**Route:** `/assessment`

This module provides access to five validated clinical screening tools. Each assessment is displayed as an activity card with metadata (duration, difficulty, cognitive domains, materials) and links to its dedicated interactive page.

| Instrument | Full Name | Duration | Key Domains |
|---|---|---|---|
| **MMSE** | Mini-Mental State Examination | ~10 min | Orientation, Memory, Attention, Language, Visuospatial |
| **MoCA** | Montreal Cognitive Assessment | ~15 min | Memory, Visuospatial, Executive Function, Attention, Language |
| **Mini-Cog** | Mini-Cog Screen | ~3 min | Memory, Executive Function |
| **Trail Making** | Trail Making Test (Parts A & B) | ~10 min | Processing Speed, Visual Scanning, Set-Shifting |
| **Boston Naming** | Boston Naming Test | ~15 min | Language, Word Finding, Confrontation Naming |

Each assessment has a dedicated page built from a shared component architecture (`AssessmentHeader`, `AssessmentResultsPage`, `QuestionInput`, section-specific components). Results are scored and displayed with clinical interpretation guidance.

All assessments support a **Practice Mode** that allows users to navigate through sections and skip questions without being blocked by incomplete answers — useful for familiarisation before a formal attempt.

The listing page includes:

- **Category filters** (memory, attention, language, etc.)
- **Duration filters** (quick ≤15 min, standard 15–30 min, comprehensive >30 min)
- **Free-text search** across title, description, cognitive areas, and instrument type
- **Skeleton loading states** for perceived performance
- A **FAQ** sub-page (`/assessment/faq`) with common questions about the instruments

---

### 6.3 Cognitive Training Activities

**Route:** `/cognitive`

Eight gamified brain training activities are implemented, each with multiple difficulty levels and real-time scoring.

| Activity | Type | Cognitive Domains |
|---|---|---|
| **Crossword** | Word puzzle | Language, Memory, Vocabulary |
| **Word Scramble** | Word reconstruction | Language, Processing Speed |
| **Word Search** | Visual search | Attention, Visual Scanning |
| **Sudoku** | Number logic | Executive Function, Working Memory |
| **Math Challenge** | Arithmetic problems | Numerical Processing, Attention |
| **Number Memory** | Sequence recall | Working Memory, Attention |
| **Number Patterns** | Pattern completion | Abstract Reasoning, Pattern Recognition |
| **Quick Tap** | Reaction task | Processing Speed, Selective Attention |

Each activity follows a consistent flow:

1. **Starting screen** — difficulty selection and instructions.
2. **Active gameplay** — with a live header showing score, timer, progress, difficulty, and available hints.
3. **Completion screen** — final score, time taken, and a confetti celebration animation.

Word-based activities use locale-specific word lists (`wordlists/en.ts`, `wordlists/pt-BR.ts`, `wordlists/pt-PT.ts`) so content is culturally appropriate for each language.

---

### 6.4 Physical Activities

**Route:** `/physical`

A library of physical exercise activities organized by category, duration, and difficulty, designed to encourage regular movement in older adults.

**Activity categories:** Cardio, Strength, Flexibility, Balance, Dance.

**Features:**
- Grid and list view modes.
- Quick access shortcuts to a Routine Library, personal routines, and a Progress Dashboard.
- Filtering by category, duration, and text search.
- Each activity includes materials needed, step-by-step instructions, and an optional video component.

---

## 7. Internationalization

The application supports three locales:

| Code | Language |
|---|---|
| `en` | English |
| `pt-BR` | Portuguese (Brazil) |
| `pt-PT` | Portuguese (Portugal) |

All user-facing strings are externalized in `messages/<locale>.json` files. The `next-intl` library handles locale detection via middleware, locale-prefixed routing, and server/client translation hooks (`useTranslations`). Game content (word lists, assessment questions, instructions) is also locale-aware.

---

## 8. Accessibility

ClosestCare is built with accessibility as a first-class concern:

- **Skip links** (`SkipLinks` component) allow keyboard users to jump directly to main content.
- **ARIA labels** on interactive elements (search inputs, buttons, game controls).
- **Semantic HTML** with proper heading hierarchy.
- **Keyboard navigation** supported throughout.
- **Sufficient color contrast** using the Tailwind slate/blue color scale.
- **Responsive design** for use on mobile, tablet, and desktop, accommodating users with different device preferences.
- **Loading skeletons** to prevent layout shift during data loading.
- **Timeout warnings** to alert users before session expiry.
- **Font size controls** available within each assessment section for users with low vision.

---

## 9. Project Structure

```
src/
├── app/
│   └── [locale]/              # Locale-aware route segments
│       ├── layout.tsx         # Root layout with i18n provider
│       ├── page.tsx           # Home page
│       ├── assessment/        # Assessment instruments
│       │   ├── page.tsx       # Listing page
│       │   ├── mmse/          # MMSE assessment
│       │   ├── moca/          # MoCA assessment
│       │   ├── mini-cog/      # Mini-Cog assessment
│       │   ├── trail-making/  # Trail Making Test
│       │   ├── boston-naming/ # Boston Naming Test
│       │   └── faq/           # FAQ page
│       ├── cognitive/         # Cognitive training games
│       │   ├── page.tsx
│       │   ├── crossword/
│       │   ├── sudoku/
│       │   ├── word-scramble/
│       │   ├── word-search/
│       │   ├── math-challenge/
│       │   ├── number-memory/
│       │   ├── number-patterns/
│       │   └── quick-tap/
│       └── physical/          # Physical activity library
├── components/
│   ├── assessments/           # Assessment UI components
│   │   ├── shared/            # Reusable assessment wrappers
│   │   ├── mmse/              # MMSE-specific sections
│   │   ├── moca/              # MoCA-specific sections
│   │   ├── mini-cog/          # Mini-Cog sections
│   │   ├── trail-making/      # Trail Making canvas
│   │   └── boston-naming/     # Boston Naming items
│   ├── cognitive/             # Game components and headers
│   │   └── activities/        # Individual game implementations
│   ├── activity/              # Shared activity card
│   ├── ui/                    # Generic UI primitives
│   ├── language/              # Language selector/provider
│   ├── theme/                 # Dark/light mode
│   └── navbar/                # Navigation bar
├── config/
│   └── assessments/           # Assessment scoring configurations
├── lib/                       # Game generators, PDF export, utilities
├── types/                     # TypeScript type definitions
├── hooks/                     # Custom React hooks
├── i18n/                      # i18n routing/request config
└── middleware.ts              # Locale detection middleware
messages/
├── en.json                    # English translations
├── pt-BR.json                 # Portuguese (Brazil) translations
└── pt-PT.json                 # Portuguese (Portugal) translations
```

---

## 10. Running the Project

**Prerequisites:** Node.js 18+ and npm.

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`. Navigating to `/` redirects to the default locale (e.g., `/en/`).

```bash
# Production build
npm run build
npm run start

# Lint
npm run lint
```
