# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Contexts Module

React contexts for cross-cutting concerns that need to be accessible across many components without prop-drilling.

## Theme

`ThemeContext.tsx` exports:
- `Theme` type: `"dark" | "light" | "system"`
- `ThemeProviderState`: `{ theme: Theme; setTheme: (theme: Theme) => void }`
- `ThemeProviderContext`: the React context (default `undefined`, so `useTheme` throws outside a provider)
- `THEME_STORAGE_KEY`: localStorage key (`"canvas-ui-theme"`, also hardcoded in the inline script in `index.html`)

`ThemeProvider.tsx` (mounted in `main.tsx`) holds the theme state, persists it, and syncs the `data-theme` attribute on `:root`:
- `"light"` / `"dark"` → sets `data-theme` to that value
- `"system"` → removes the attribute; the `prefers-color-scheme` branch of `@custom-variant dark` in `src/index.css` takes over (live OS changes need no JS)

The provider lives in its own file (separate from the context) so the file only exports a component, which keeps React Fast Refresh working.

## Adding New Contexts

- Keep each context in its own file
- Export the context object, the initial/default state, and any associated types from the same file
- The consuming hook (`use<ContextName>`) lives in `src/hooks/`, not here
- Contexts should hold **shared UI/session state** only — server state belongs in React Query (planned), ephemeral local state stays in components
