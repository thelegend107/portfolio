import Link from "next/link"

export default function NavItem({
    label,
    href,
    isCurrent,
    onNavigate,
}: {
    label: string
    href: string
    isCurrent: boolean
    onNavigate?: () => void
}) {
    return (
        <li>
            <Link
                href={href}
                prefetch={false}
                className="nav-link"
                aria-current={isCurrent ? "location" : undefined}
                onClick={onNavigate}
            >
                {label}
            </Link>
        </li>
    )
}
