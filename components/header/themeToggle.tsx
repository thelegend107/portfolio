"use client"

import { useEffect, useSyncExternalStore } from "react"
import { IconMoon, IconSun } from "@/components/icons/InkIcon"
import {
    followSystemTheme,
    isDarkTheme,
    subscribeToTheme,
    syncThemeColor,
    toggleTheme,
} from "@/utils/theme"

export default function ThemeToggle() {
    const isDark = useSyncExternalStore(
        subscribeToTheme,
        isDarkTheme,
        () => false
    )

    useEffect(() => {
        syncThemeColor()
        return followSystemTheme()
    }, [])

    return (
        <button
            type="button"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="ink-theme-toggle"
            onClick={toggleTheme}
        >
            <span className="ink-theme-pill">
                <span className="ink-theme-thumb">
                    <IconSun size={14} className="dark:hidden" />
                    <IconMoon size={14} className="hidden dark:block" />
                </span>
            </span>
        </button>
    )
}
