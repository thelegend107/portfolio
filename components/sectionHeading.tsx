export default function SectionHeading({
    title,
    lede,
}: {
    title: string
    lede?: string
}) {
    return (
        <header className="mb-6 md:mb-7">
            <h2 className="type-title">{title}</h2>
            {lede ? <p className="section-lede mt-2.5">{lede}</p> : null}
        </header>
    )
}
