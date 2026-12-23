"use client"

import type { PointerEvent, ReactNode } from "react"
import { IconArrowRight } from "@/components/icons/InkIcon"

function trackHighlight(event: PointerEvent<HTMLAnchorElement>) {
    const { currentTarget: link, clientX, clientY } = event
    const bounds = link.getBoundingClientRect()
    link.style.setProperty("--ink-x", `${clientX - bounds.left}px`)
    link.style.setProperty("--ink-y", `${clientY - bounds.top}px`)
}

export default function InkCta({
    href,
    children,
}: {
    href: string
    children: ReactNode
}) {
    return (
        <a href={href} onPointerMove={trackHighlight} className="ink-cta">
            {children}
            <IconArrowRight size={14} />
        </a>
    )
}
