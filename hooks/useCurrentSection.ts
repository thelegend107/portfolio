import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function useCurrentSection(sectionIds: readonly string[]) {
    const pathname = usePathname()
    const [currentId, setCurrentId] = useState<string>()
    const [isPageEnd, setIsPageEnd] = useState(false)

    useEffect(() => {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                const entered = entries.find((entry) => entry.isIntersecting)
                if (entered) setCurrentId(entered.target.id)
            },
            { rootMargin: "-45% 0px -55% 0px" }
        )
        const footerObserver = new IntersectionObserver(
            ([entry]) => setIsPageEnd(entry.isIntersecting),
            { threshold: 0.9 }
        )

        for (const id of sectionIds) {
            const section = document.getElementById(id)
            if (section) sectionObserver.observe(section)
        }
        const footer = document.querySelector("body > footer")
        if (footer) footerObserver.observe(footer)

        return () => {
            sectionObserver.disconnect()
            footerObserver.disconnect()
            setCurrentId(undefined)
            setIsPageEnd(false)
        }
    }, [pathname, sectionIds])

    return isPageEnd && currentId ? sectionIds.at(-1) : currentId
}
