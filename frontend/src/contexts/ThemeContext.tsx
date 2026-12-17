import { createContext } from "react";

export type Theme = "dark" | "light" | "system";

export const THEME_STORAGE_KEY = "canvas-ui-theme";

export type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

// Undefined default so useTheme() can detect a missing ThemeProvider.
export const ThemeProviderContext = createContext<ThemeProviderState | undefined>(undefined);
