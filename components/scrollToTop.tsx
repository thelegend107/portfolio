import Link from "next/link"
import { IconArrowUp } from "@/components/icons/InkIcon"

export default function ScrollToTop() {
    return (
        <Link
            href="/#top"
            prefetch={false}
            aria-label="Back to top"
            className="ink-scroll-top"
        >
            <IconArrowUp size={18} />
        </Link>
    )
}
