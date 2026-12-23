import type { ReactNode } from "react"

export default function LinkButton({
    href,
    children,
}: {
    href: string
    children: ReactNode
}) {
    return (
        <a
            className="btn"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
        >
            {children}
            <span className="sr-only">{" (opens in a new tab)"}</span>
        </a>
    )
}
