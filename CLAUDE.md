# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. Update this file accordingly with each change that was made.

## Workshop Outline

### Module 1: JavaScript Fundamentals (6 lessons, Beginner, StackBlitz)

1. Variables and Data Types
2. Functions
3. Objects and Arrays
4. Destructuring and Spread
5. Promises and Async/Await
6. Modules (import/export)

### Module 2: TypeScript Essentials (5 lessons, Intermediate, StackBlitz)

1. Type Annotations and Inference
2. Interfaces and Type Aliases
3. Generics
4. Type Narrowing and Guards
5. Enums and Literal Types

### Module 3: React Native Basics (7 lessons, Intermediate, Expo Snack)

1. What is React Native?
2. Core Components
3. Styling with StyleSheet
4. State and Props
5. Lists with FlatList
6. Navigation (React Navigation)
7. Common Hooks

### Module 4: Testing with Jest (5 lessons, Intermediate, StackBlitz)

1. Introduction to Jest
2. Matchers and Assertions
3. Mocking Functions and Modules
4. Testing Async Code
5. Setup, Teardown, and Patterns

### Module 5: React Native Testing Library (5 lessons, Intermediate, StackBlitz)

1. Introduction to RNTL
2. Queries and Finding Elements
3. Firing Events and User Interactions
4. Testing Async Behavior
5. Real-World Testing Patterns

### Module 6: E2E Testing with Maestro (5 lessons, Intermediate, no editor)

1. Introduction to Maestro
2. Writing Your First Flow
3. Interactions and Assertions
4. Advanced Flows
5. Maestro in CI/CD

## Development Commands

- `npm run dev` — Start dev server at localhost:4321
- `npm run build` — Production build to `./dist/`
- `npm run preview` — Preview production build locally
- `npm run astro ...` — Run Astro CLI commands (e.g., `astro add`, `astro check`)

## Architecture

Astro v5 project with strict TypeScript, MDX content collections, React islands, and Tailwind CSS v4.

### Tech Stack

- **Astro v5** with `@astrojs/mdx` and `@astrojs/react` integrations
- **React** for interactive islands (EditorEmbed, CollapsibleModule)
- **Tailwind CSS v4** via `@tailwindcss/vite` + `@tailwindcss/typography` for prose styling
- **Shiki** (`github-dark` theme) for code block syntax highlighting

### Key Directories

```
src/
  content.config.ts              # Content collection schema (lessons)
  styles/global.css              # Tailwind imports + theme
  lib/
    stackblitz-templates.ts      # StackBlitz template configs per category
    load-exercises.ts            # Build-time exercise file loader (node:fs)
  layouts/
    BaseLayout.astro             # HTML shell, Header, Footer, global.css
    LessonLayout.astro           # Split-view grid (content left, editor right)
  components/
    Header.astro                 # Site header/nav
    Footer.astro                 # Site footer
    ModuleCard.astro             # Category section on homepage
    LessonCard.astro             # Individual lesson link card
EditorEmbed.tsx              # React island: StackBlitz SDK embed / Expo Snack iframe
    CollapsibleModule.tsx        # React island: collapsible section
  pages/
    index.astro                  # Homepage with categorized lesson grid
    lessons/[...slug].astro      # Dynamic lesson route (loads exercise files at build time)
  data/lessons/
    01-javascript/               # 6 MDX files
    02-typescript/               # 5 MDX files
    03-react-native/             # 7 MDX files
    04-jest/                     # 5 MDX files
    05-rntl/                     # 5 MDX files
    06-maestro/                  # 5 MDX files
  data/exercises/                # Local exercise starter files for StackBlitz SDK
    01-javascript/               # 6 exercise dirs (index.js each)
    02-typescript/               # 5 exercise dirs (index.ts each)
    04-jest/                     # 5 exercise dirs (source + .test.js each)
    05-rntl/                     # 5 exercise dirs (component + .test.js each)
```

### Content Collection Schema

Lessons collection with fields: `title`, `description`, `category`, `categoryLabel`, `order`, `editorType` (`stackblitz`/`expo-snack`/`none`), `editorUrl` (Expo Snack only), `editorOptions`.

### StackBlitz Exercises

StackBlitz lessons (21 total) use `@stackblitz/sdk` `embedProject()` instead of external URLs. Exercise files are stored locally in `src/data/exercises/{lessonId}/` and loaded at build time via `node:fs`. Template configs in `src/lib/stackblitz-templates.ts` provide the correct `package.json` (dependencies, scripts) per category. Expo Snack lessons (7) still use iframe embeds with `editorUrl`.

### Layout Architecture

- **Split-view**: CSS Grid (`lg:grid-cols-2`) in `LessonLayout.astro`. MDX content on left, `EditorEmbed.tsx` (React island, `client:load`) on right.
- **Responsive**: Desktop = side-by-side. Mobile = stacked (content on top, editor at 50vh below). Maestro lessons (`editorType: none`) render full-width.
- **Navigation**: Prev/next lesson links, breadcrumbs.
- **Homepage**: Hero + modules grouped by category. JS Fundamentals collapsed by default via `CollapsibleModule.tsx` (`client:visible`).
