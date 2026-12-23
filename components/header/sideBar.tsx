"use client"

import { useEffect, useId, useRef, useState } from "react"
import Navbar from "@/components/header/navbar"
import { IconClose, IconMenu } from "@/components/icons/InkIcon"

const FOCUSABLE = "a[href], button:not([disabled])"

export default function SideBar() {
    const [isOpen, setIsOpen] = useState(false)
    const openRef = useRef<HTMLButtonElement>(null)
    const closeRef = useRef<HTMLButtonElement>(null)
    const menuRef = useRef<HTMLElement>(null)
    const titleId = useId()

    useEffect(() => {
        const menu = menuRef.current
        const opener = openRef.current
        if (!isOpen || !menu) return

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        closeRef.current?.focus({ preventScroll: true })

        const close = () => setIsOpen(false)
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                close()
                return
            }
            if (event.key !== "Tab") return
            const items = menu.querySelectorAll<HTMLElement>(FOCUSABLE)
            const first = items[0]
            const last = items[items.length - 1]
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first.focus()
            }
        }
        const desktop = window.matchMedia("(min-width: 48rem)")

        window.addEventListener("keydown", onKeyDown)
        desktop.addEventListener("change", close)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", onKeyDown)
            desktop.removeEventListener("change", close)
            opener?.focus({ preventScroll: true })
        }
    }, [isOpen])

    return (
        <div className="md:hidden">
            <button
                ref={openRef}
                type="button"
                className="ink-icon-btn -ml-2.5"
                aria-label="Open menu"
                aria-expanded={isOpen}
                aria-controls="site-menu"
                onClick={() => setIsOpen(true)}
            >
                <IconMenu size={22} />
            </button>
            <aside
                ref={menuRef}
                id="site-menu"
                role="dialog"
                aria-modal={isOpen}
                aria-labelledby={titleId}
                inert={!isOpen}
                data-open={isOpen}
                className="site-menu"
            >
                <div className="site-menu-bar">
                    <p id={titleId} className="type-lead">
                        Moe Ayoub
                    </p>
                    <button
                        ref={closeRef}
                        type="button"
                        className="ink-icon-btn -mr-2.5"
                        aria-label="Close menu"
                        onClick={() => setIsOpen(false)}
                    >
                        <IconClose size={22} />
                    </button>
                </div>
                <Navbar onNavigate={() => setIsOpen(false)} />
            </aside>
        </div>
    )
}
