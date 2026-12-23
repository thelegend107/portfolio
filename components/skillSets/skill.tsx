import skillMarks from "@/components/skillSets/skillMarks"

function initials(name: string) {
    return name
        .replace(/[^A-Za-z0-9+#]/g, "")
        .slice(0, 2)
        .toUpperCase()
}

export default function Skill({ name }: { name: string }) {
    const Mark = skillMarks[name]

    return (
        <li className="skill-chip">
            <span className="skill-mark" aria-hidden>
                {Mark ? <Mark className="skill-glyph" /> : initials(name)}
            </span>
            {name}
        </li>
    )
}
