import type { ReactNode } from "react"

export default function LinkButton({
    href,
    children,
    download = false,
}: {
    href: string
    children: ReactNode
    download?: boolean
}) {
    return (
        <a
            className="btn"
            href={href}
            download={download}
            target={download ? undefined : "_blank"}
            rel={download ? undefined : "noopener noreferrer"}
        >
            {children}
            {download ? null : (
                <span className="sr-only">{" (opens in a new tab)"}</span>
            )}
        </a>
    )
}
