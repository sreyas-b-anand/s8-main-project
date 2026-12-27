"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const THEME_STORAGE_KEY = "ubsp-theme";
const THEME_CHANGE_EVENT = "ubsp-theme-change";
const DARK_MODE_QUERY = "(prefers-color-scheme: dark)";

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return undefined;
}

function subscribeToTheme(onChange) {
  const mediaQuery = window.matchMedia(DARK_MODE_QUERY);
  const syncTheme = () => {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      storedTheme === "dark" ||
      (!storedTheme && mediaQuery.matches);

    document.documentElement.classList.toggle("dark", prefersDark);
    onChange();
  };
  const notifyThemeChange = () => onChange();

  window.addEventListener("storage", syncTheme);
  window.addEventListener(THEME_CHANGE_EVENT, notifyThemeChange);
  mediaQuery.addEventListener("change", syncTheme);

  return () => {
    window.removeEventListener("storage", syncTheme);
    window.removeEventListener(THEME_CHANGE_EVENT, notifyThemeChange);
    mediaQuery.removeEventListener("change", syncTheme);
  };
}

/**
 * Standalone theme toggle. Reflects the persisted preference and writes both
 * to localStorage and the `html.dark` class directly.
 * No prop drilling — can be placed anywhere in the tree.
 */
export default function ThemeToggle({ className }) {
  const dark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
  }

  // Avoid icon flash before mount
  if (dark === undefined) {
    return (
      <span
        className={cn(
          "inline-flex size-8 items-center justify-center rounded-md",
          className
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md",
        "text-muted-foreground hover:text-foreground hover:bg-accent",
        "transition-colors duration-150",
        className
      )}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
