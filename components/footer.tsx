import ScrollToTop from "@/components/scrollToTop"
import { IconMail } from "@/components/icons/InkIcon"
import {
    SiGithub,
    SiLinkedin,
    SiNextdotjs,
    SiPostgresql,
    SiReact,
    SiSalesforce,
    SiSupabase,
    SiTailwindcss,
    SiTypescript,
    SiVercel,
} from "react-icons/si"

const stackLinks = [
    { label: "Vercel", href: "https://vercel.com", Mark: SiVercel },
    { label: "Next.js", href: "https://nextjs.org", Mark: SiNextdotjs },
    { label: "React", href: "https://react.dev", Mark: SiReact },
    {
        label: "Tailwind CSS",
        href: "https://tailwindcss.com",
        Mark: SiTailwindcss,
    },
    {
        label: "TypeScript",
        href: "https://typescriptlang.org",
        Mark: SiTypescript,
    },
]

const contactLinks = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mhayoub/",
        Mark: SiLinkedin,
    },
    { label: "Email", href: "mailto:mma.ayoub@outlook.com", Mark: IconMail },
    {
        label: "GitHub",
        href: "https://github.com/thelegend107/portfolio",
        Mark: SiGithub,
    },
    {
        label: "Trailblazer",
        href: "https://www.salesforce.com/trailblazer/thelegend107",
        Mark: SiSalesforce,
    },
]

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-top">
                <ScrollToTop />
            </div>
            <div className="page-frame flex flex-col gap-5 pb-5 pt-9 md:flex-row md:items-end md:justify-between md:pt-6">
                <div>
                    <ul className="footer-contact">
                        {contactLinks.map(({ label, href, Mark }) => {
                            const isExternal = href.startsWith("http")

                            return (
                                <li key={href}>
                                    <a
                                        href={href}
                                        target={isExternal ? "_blank" : undefined}
                                        rel={
                                            isExternal
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className="footer-contact-link"
                                    >
                                        <Mark size={16} aria-hidden />
                                        {label}
                                        {isExternal ? (
                                            <span className="sr-only">
                                                {" (opens in a new tab)"}
                                            </span>
                                        ) : null}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                    <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://www.eulatemplate.com/live.php?token=7DlkmycJf9FkjqotsXL4gYNIhu9iw5e7"
                        className="site-footer-license"
                    >
                        © {new Date().getFullYear()} Moe Ayoub
                        <span className="sr-only">, license agreement</span>
                    </a>
                </div>
                <div>
                    <div className="flex flex-wrap items-center gap-x-2">
                        <p>Built with</p>
                        <ul className="flex flex-wrap md:-mr-3.5">
                            {stackLinks.map(({ label, href, Mark }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        aria-label={label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="ink-brand-link"
                                    >
                                        <Mark size={16} aria-hidden />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <p className="site-footer-stack md:justify-end">
                        <span className="ink-inline-mark">
                            <SiPostgresql size={16} aria-hidden />
                            Postgres
                        </span>
                        on
                        <span className="ink-inline-mark">
                            <SiSupabase size={16} aria-hidden />
                            Supabase
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
