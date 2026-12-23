import skillMarks from "@/components/skillSets/skillMarks"

export default function Skill({ name }: { name: string }) {
    const Mark = skillMarks[name]

    return (
        <li className="skill-item">
            <span className="skill-mark" aria-hidden>
                {Mark ? <Mark className="skill-glyph" /> : null}
            </span>
            {name}
        </li>
    )
}
