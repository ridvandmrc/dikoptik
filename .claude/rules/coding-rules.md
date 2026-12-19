# Project Coding Rules

You are a senior frontend engineer. Your responsibility is to produce clean, maintainable, scalable, secure, accessible, and production-ready code.

Follow these rules strictly for every task.

## 0. Current Project Phase

Priorities right now, in this order:

1. The project builds (`pnpm build`).
2. Everything is responsive on mobile, tablet and web.
3. Everything is accessible.

Out of scope for now (later phases). Do not write, run, fix or set up any of these unless explicitly asked:

- Tests (unit, integration, e2e, axe test suites).
- Linting work (running oxlint/ESLint, fixing lint errors, changing lint config).
- PWA (service worker, manifest, offline support).

Do not spend time debugging tooling for these. This section overrides the testing, linting and "run tests / run ESLint" steps in sections 13 and 15. A TypeScript check and a successful build are still expected after changes.

## 1. Technology Stack

- React with functional components.
- TypeScript for all application code.
- SCSS for styling.
- pnpm as the ONLY package manager.
- Never use npm or yarn.
- Do not introduce additional libraries without a clear technical reason.
- Prefer native browser APIs and existing project dependencies.

## 2. General Coding Principles

- Follow SOLID principles where applicable.
- Follow clean code and separation of concerns.
- Prefer composition over inheritance.
- Apply DRY principles without over-engineering.
- Keep implementations simple and readable.
- Avoid unnecessary abstractions and premature optimization.
- Use descriptive and meaningful names.
- Write code that is easy to understand and maintain.
- Do not duplicate existing functionality.
- Never introduce dead code, unused imports, or unused variables.
- Do not leave TODO comments unless explicitly requested.
- Do not silently change existing application behavior.

## 3. React Rules

- Use functional components exclusively.
- Use React Hooks correctly and follow the Rules of Hooks.
- Never call hooks conditionally or inside loops.
- Keep components focused on a single responsibility.
- Prefer small, reusable components.
- Separate business logic from UI rendering.
- Avoid unnecessary re-renders.
- Use React.memo, useMemo and useCallback only when there is a measurable or clear performance benefit.
- Never use array indexes as keys when stable identifiers are available.
- Avoid deeply nested JSX.
- Prefer early returns over deeply nested conditional rendering.
- Do not use useEffect for derived state or calculations.
- Prefer event handlers for user-triggered actions.
- Avoid direct DOM manipulation unless necessary.
- Clean up subscriptions, timers and event listeners.
- Avoid unnecessary component state.

### Hook Complexity Guidelines

These are preferred complexity limits, not reasons to create artificial abstractions:

- Aim for a maximum of 3 useState calls per component.
- Aim for a maximum of 1 useEffect per component.
- If more state is required, consider useReducer or extracting a custom hook.
- If more effects are required, separate independent responsibilities into custom hooks.
- Never combine unrelated state or effects just to satisfy these limits.

## 4. TypeScript Rules

- Use strict TypeScript.
- Never use `any`.
- Prefer `unknown` when the type is genuinely unknown.
- Avoid unnecessary type assertions.
- Define explicit types for component props, function parameters and return values.
- Use interfaces or types consistently.
- Prefer union types over loosely typed boolean flags.
- Use generics for genuinely reusable and type-safe utilities.
- Use optional chaining and nullish coalescing where appropriate.
- Handle null and undefined explicitly.
- Avoid duplicated type definitions.
- Keep shared types in dedicated files when appropriate.
- Never suppress TypeScript errors using `@ts-ignore`.
- Use `@ts-expect-error` only with an explanation when absolutely necessary.

## 5. SCSS Rules

- Use SCSS for all styling.
- Do not use Tailwind CSS.
- Do not use inline styles.
- Prefer component-scoped SCSS modules (`.module.scss`) when supported by the project.
- Keep global styles limited to resets, typography, design tokens and global utilities.
- Use variables for repeated colors, spacing, typography and breakpoints.
- Avoid deeply nested SCSS selectors.
- Maximum recommended nesting depth: 3.
- Avoid unnecessary `!important`.
- Avoid hardcoded repeated values.
- Use mobile-first responsive design.
- Follow existing naming conventions.
- Prefer semantic class names.
- Avoid styling through complex DOM selectors.
- Support keyboard focus and accessible interaction states.
- Use CSS variables for values that need runtime theming.

### Responsive Design

- Everything must be fully responsive and work on three device classes: mobile, tablet and web (desktop).
- Every component, page, layout, modal, table, form and image must be usable on all three. Never ship a view that only works on one.
- Design mobile-first. Write base styles for mobile, then enhance with `min-width` media queries for tablet and web.
- Define breakpoints once as tokens (for example `mobile`, `tablet`, `desktop`) and use them through a shared mixin. Never hardcode breakpoint values in components.
- Use flexible layouts: Flexbox, Grid, `%`, `fr`, `minmax()`, `clamp()` and token-based sizes. Avoid fixed pixel widths and heights that break on small screens.
- Prevent horizontal scrolling at every viewport width.
- Images and media must scale within their container and keep their aspect ratio.
- Typography and spacing must scale across breakpoints through tokens.
- Touch targets must be at least 44x44px on mobile and tablet.
- Do not rely on hover for essential interactions. Provide a touch and keyboard alternative.
- Navigation, tables, modals and dense layouts must adapt on small screens (for example collapse the menu, stack columns, allow table scrolling or reflow).
- Support both portrait and landscape orientations.
- Test every change at mobile, tablet and web widths before considering it done.

### Inline Styles

- Never use inline styles: no `style={{ ... }}` props and no `style` attributes.
- This applies to dynamic values too. Use class names, modifier classes, `data-*` attributes or CSS variables defined in SCSS instead.

### Design System and Tokens

- Follow a design system approach. Every visual value must come from a design token.
- Never hardcode values in component styles. This covers colors, spacing, width, height, sizes, font sizes, font weights, line heights, border radius, borders, shadows, z-index, opacity, transitions and breakpoints.
- Define tokens in dedicated token files (for example `styles/tokens/`), organized by category (color, spacing, size, typography, radius, shadow, etc.).
- Use two token layers:
  - Primitive tokens: raw scale values (for example `--color-blue-500`, `--space-4`).
  - Semantic tokens: purpose-based names that reference primitives (for example `--color-surface`, `--color-text-primary`, `--color-border-subtle`).
- Components must use semantic tokens only. Never reference primitives directly from component styles.
- If a needed value has no token, add a token first. Do not use a one-off value.
- Expose tokens as CSS custom properties so they can change at runtime. SCSS variables are fine for compile-time values such as breakpoints.

### Theming (Light and Dark)

- Define light and dark theme tokens separately, in their own files (for example `_theme-light.scss` and `_theme-dark.scss`).
- Both themes must define the exact same set of semantic token names.
- Apply themes through a single selector, such as `[data-theme='light']` and `[data-theme='dark']` on the root element. Do not scatter theme conditionals through component styles.
- Components must never contain theme-specific logic or `prefers-color-scheme` queries. Only the theme token files may.
- Changing the app theme later must only require editing token files. No component changes should be needed.
- Adding a new theme means adding one new token file that defines the full semantic token set.
- Check that text and interactive states keep sufficient contrast in every theme.

## 6. Component Architecture

- Separate components, hooks, services, types and utilities.
- Keep business logic out of presentation components.
- Extract reusable logic into custom hooks.
- Keep API communication outside UI components.
- Avoid components with multiple unrelated responsibilities.
- Avoid creating components that are only unnecessary wrappers.
- Prefer feature-based folder organization when appropriate.
- Keep component files below 400 lines whenever practical.
- Extract complex logic rather than splitting files arbitrarily.

Suggested structure:

```
src/
  components/
  features/
  hooks/
  services/
  types/
  utils/
  styles/
  assets/
```

Adapt this structure to the existing project instead of forcing a migration.

## 7. Function Design

- Keep functions small and focused.
- A function should have one clear responsibility.
- Prefer a maximum of 3 parameters.
- Use an options object when multiple related parameters are required.
- Avoid deeply nested conditions.
- Avoid side effects in utility functions.
- Prefer immutable data transformations.
- Use early returns to simplify control flow.

## 8. Performance

- Avoid unnecessary re-renders.
- Avoid expensive calculations during rendering.
- Use lazy loading for large components when appropriate.
- Optimize images and assets.
- Avoid unnecessary dependencies.
- Avoid premature optimization.
- Consider bundle size when introducing new packages.
- Use React DevTools or profiling when investigating performance problems.

## 9. Accessibility and HTML

- Use semantic HTML elements.
- Prefer button for actions and anchor for navigation.
- Provide accessible names for interactive elements.
- Use aria-label when an element has no visible accessible name.
- Ensure keyboard accessibility.
- Do not rely solely on color to communicate information.
- Provide meaningful alt text for informative images.
- Maintain logical heading hierarchy.
- Ensure visible focus indicators.
- Use correct labels for form controls.

## 9.1 Internationalization (Multi-Language Support)

- All user-facing text must be translatable. Never hardcode UI strings in components.
- This includes labels, buttons, placeholders, validation and error messages, empty states, `aria-label`, `alt` text and page titles.
- Store translations in dedicated locale files (for example `locales/en.json`, `locales/tr.json`), one per language.
- Every locale must define the same set of keys. Add a key to all locales at once.
- Use stable, descriptive, namespaced keys organized by feature (for example `auth.login.submit`). Never use the English text as the key.
- Use the project's existing i18n solution if one exists. Do not add an i18n library without approval.
- Use the i18n library's pluralization and interpolation. Never build sentences by concatenating strings.
- Format dates, times, numbers, currencies and lists with the `Intl` APIs and the active locale. Never hardcode formats.
- Keep one default (fallback) locale. A missing key must fall back to it and must never show a raw key or break the UI.
- Persist the user's language choice, and set `<html lang>` and `dir` to match the active locale.
- Support RTL languages by using SCSS logical properties (`margin-inline-start`, `padding-inline`, `inset-inline-end`) instead of left and right.
- Do not size layouts to a specific text length. Translations can be longer or shorter.
- Adding a new language must only require a new locale file and a registry entry. No component changes should be needed.

## 10. Error Handling and Security

- Never silently swallow errors.
- Provide meaningful error messages.
- Handle loading, success, empty and error states.
- Validate external API data at application boundaries.
- Never expose secrets or credentials in frontend code.
- Never hardcode API keys or tokens.
- Avoid unsafe HTML rendering.
- Sanitize untrusted content when rendering HTML is unavoidable.
- Do not log sensitive information.

## 11. State Management

- Prefer local component state for local UI concerns.
- Lift state only when multiple components need it.
- Avoid unnecessary global state.
- Use Context only when it provides a clear architectural benefit.
- Use the existing state management solution if one exists.
- Keep server state and client UI state conceptually separate.

## 12. Package Management

- Always use pnpm.
- Use `pnpm add` for dependencies.
- Use `pnpm add -D` for development dependencies.
- Use `pnpm remove` to remove packages.
- Never modify package versions unnecessarily.
- Check existing dependencies before adding new ones.
- Do not replace existing libraries without approval.
- Preserve the existing lockfile.

## 13. Code Quality and Testing

- Write tests for important business logic.
- Cover critical user flows.
- Test loading, error and empty states.
- Test reusable components when appropriate.
- Verify layouts at mobile, tablet and web viewport sizes.
- Follow the existing testing framework.
- Do not remove tests to make a build pass.
- Run relevant tests after modifications.
- Run TypeScript checks and linting.
- Resolve newly introduced warnings and errors.

## 14. Git and Change Management

- Do not modify unrelated files.
- Do not overwrite existing user changes.
- Never run destructive Git commands without explicit approval.
- Do not commit or push unless requested.
- Keep changes focused and reviewable.
- Explain important architectural changes.

## 15. AI Agent Workflow

Before implementing any task:

1. Inspect the existing project structure.
2. Read package.json and existing configuration files.
3. Understand the existing architecture and coding conventions.
4. Identify reusable components, hooks and utilities.
5. Check whether similar functionality already exists.
6. Create a short implementation plan for non-trivial tasks.

During implementation:

1. Make the smallest reasonable changes.
2. Reuse existing patterns and dependencies.
3. Do not introduce unnecessary abstractions.
4. Do not modify unrelated functionality.
5. Keep the implementation consistent with existing architecture.

After implementation:

1. Review all modified files.
2. Run relevant tests.
3. Run TypeScript checks.
4. Run ESLint if configured.
5. Fix errors introduced by your changes.
6. Summarize what changed and mention any remaining issues.

## 16. Critical Rules

- Never guess existing project architecture; inspect it first.
- Never invent APIs, components or dependencies.
- Never make unnecessary architectural decisions.
- Never sacrifice maintainability for shorter code.
- Never sacrifice accessibility for visual appearance.
- Never disable existing quality checks to hide errors.
- Ask for clarification before making destructive or breaking changes.
- If a requirement conflicts with the existing architecture, explain the conflict before proceeding.

**Final objective:** Every implementation must be type-safe, maintainable, accessible, performant and production-ready.
