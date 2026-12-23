import InkCta from "@/components/inkBasin/InkCta"
import { IconExternal } from "@/components/icons/InkIcon"

export default function ContactActions({ className }: { className: string }) {
    return (
        <div className={`contact-actions ${className}`}>
            <InkCta href="mailto:mma.ayoub@outlook.com">Email me</InkCta>
            <a
                href="/moe.ayoub_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ink-cta-secondary"
            >
                Resume
                <IconExternal size={14} />
                <span className="sr-only">{" (opens in a new tab)"}</span>
            </a>
        </div>
    )
}
