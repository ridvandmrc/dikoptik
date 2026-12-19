# dikoptik

An accessible gaming platform, starting with players who have visual impairments. React + TypeScript + SCSS Modules, managed with pnpm. Frontend only: accounts and data live in the browser (localStorage) and use mock services. No games are implemented yet.

## Commands
- `pnpm dev`: start the dev server
- `pnpm build`: type-check and build
- `pnpm lint`: oxlint (includes jsx-a11y rules)
- `pnpm test`, `pnpm test:e2e`: unit/axe and Playwright tests

## Structure
- `src/app`: layouts, providers (preferences) and the central route table
- `src/features`: `auth`, `dashboard`, `games`, `profile`, `settings`, each with its own components, pages, services and types
- `src/components`: shared `common` UI, `navigation` and `accessibility` pieces
- `src/store`: Zustand stores (auth, settings, announcer)
- `src/services`: storage (the only place that touches localStorage), speech, audio, user repository
- `src/i18n`: locale files (`en`, `tr`) and the typed `translate` function
- `src/styles`: design tokens and global styles

## Design system and theming
All colors, spacing, sizes and breakpoints come from tokens in `src/styles/themes`. Light, dark and high contrast are separate files that define the same semantic tokens, and the active theme is chosen by data attributes on `<html>`. To change the look of the app, edit those token files only. High contrast is independent of light/dark.

## Adding things
- **Language:** add its code to `LANGUAGES`, a locale JSON file (same keys as `en.json`) and an entry in `src/i18n/locales.ts` and `translate.ts`.
- **Game:** add an entry to `src/features/games/data/games.ts` and its texts to every locale file.
- **Accessibility category:** add its id to `CategoryId` and an entry to `data/categories.ts`.

## Demo authentication
Login and registration are simulated in the browser. Passwords are salted and hashed before they are stored, but this is not production security.
