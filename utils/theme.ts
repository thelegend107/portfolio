const GROUND_COLOR = { light: "#e6e7e9", dark: "#0c0c0e" }

export const themeColors = [
    { media: "(prefers-color-scheme: light)", color: GROUND_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: GROUND_COLOR.dark },
]

export const themeScript = `(function(){try{var t=localStorage.theme;document.documentElement.classList.toggle('dark',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))}catch(e){}})()`

export function isDarkTheme() {
    return document.documentElement.classList.contains("dark")
}

export function syncThemeColor() {
    const color = isDarkTheme() ? GROUND_COLOR.dark : GROUND_COLOR.light
    document
        .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
        .forEach((meta) => {
            meta.content = color
        })
}

function applyTheme(dark: boolean) {
    document.documentElement.classList.toggle("dark", dark)
    syncThemeColor()
}

export function toggleTheme() {
    const dark = !isDarkTheme()
    try {
        localStorage.setItem("theme", dark ? "dark" : "light")
    } catch {}

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduceMotion.matches || !document.startViewTransition) {
        applyTheme(dark)
        return
    }
    document.startViewTransition(() => applyTheme(dark))
}

export function subscribeToTheme(onStoreChange: () => void) {
    const observer = new MutationObserver(onStoreChange)
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    })
    return () => observer.disconnect()
}

export function followSystemTheme() {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => {
        try {
            if (localStorage.getItem("theme")) return
        } catch {}
        applyTheme(systemDark.matches)
    }
    systemDark.addEventListener("change", onChange)
    return () => systemDark.removeEventListener("change", onChange)
}
