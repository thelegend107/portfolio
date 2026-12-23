"use client"

import NavItem from "./navItem"
import useCurrentSection from "@/hooks/useCurrentSection"

const navItems = [
    { label: "Intro", hash: "top", sectionId: "intro" },
    { label: "Experience", hash: "experience", sectionId: "experience" },
    { label: "Projects", hash: "projects", sectionId: "projects" },
    { label: "Skills", hash: "skills", sectionId: "skills" },
    { label: "About", hash: "about", sectionId: "about" },
]
const sectionIds = navItems.map((item) => item.sectionId)

export default function Navbar({
    onNavigate,
    className,
}: {
    onNavigate?: () => void
    className?: string
}) {
    const currentId = useCurrentSection(sectionIds)

    return (
        <nav className={className} aria-label="Primary">
            <ul className="nav-list">
                {navItems.map((item) => (
                    <NavItem
                        key={item.sectionId}
                        label={item.label}
                        href={`/#${item.hash}`}
                        isCurrent={item.sectionId === currentId}
                        onNavigate={onNavigate}
                    />
                ))}
            </ul>
        </nav>
    )
}
