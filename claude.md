# Hifz Companion — Mobile

## Project Overview
React Native + TypeScript mobile app for Quran memorization tracking.
This is a **modular monolith** refactor — moving from flat structure to feature-based vertical slices.

## Tech Stack
- Framework: React Native
- Language: TypeScript
- Navigation: React Navigation
- State management: [Zustand / Redux — update this]
- Package manager: npm

## Architecture Rules
- Cross-module imports MUST go through `index.ts` — never import directly from another module's internals.
- Shared components must be truly generic — no module-specific logic inside `shared/`.
- Navigation: each module exports its screen components via `index.ts`; the root navigator imports from there.
- API calls live in the module's `api.ts`; the base client (axios instance, interceptors) lives in `shared/api/`.

## Coding Conventions
- Use functional components only — no class components.
- Hooks use `use` prefix; custom hooks live in the module's `hooks/` folder or `shared/hooks/` if reusable.
- Component filenames: PascalCase. Everything else: camelCase.
- No inline styles — use StyleSheet.create() or theme tokens.
- Use TypeScript strict mode — no `any` types unless commented why.
- Named exports only — no default exports except for screens (React Navigation requirement).

## Refactor Instructions (Active Task)
- Refactor ONE module at a time. Do not touch other modules.
- Provide FULL file contents, not diffs.
- Update ALL import paths after moving files.
- After each module, Metro bundler must start clean: `npx react-native start --reset-cache`.
- Do not rename components, props, or navigation route names — structure refactor only.
- Do not add new features or fix bugs unless explicitly asked.

## Commands
- Start: `npx react-native start --reset-cache`
- Android: `npx react-native run-android`
- iOS: `npx react-native run-ios`
- Type check: `tsc --noEmit`
- Lint: `npm run lint`