import type { ReactNode } from "react"

export default function SkillCategory({
    name,
    children,
}: {
    name: string
    children: ReactNode
}) {
    return (
        <div className="skill-category page-split">
            <h3 className="skill-category-name">{name}</h3>
            <ul className="skill-grid">{children}</ul>
        </div>
    )
}
