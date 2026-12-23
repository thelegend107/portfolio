import type { ReactNode } from "react"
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

const profileLinks = [
    {
        label: "Moe Ayoub on LinkedIn",
        href: "https://www.linkedin.com/in/mhayoub/",
        Mark: SiLinkedin,
    },
    {
        label: "Email Moe Ayoub",
        href: "mailto:mma.ayoub@outlook.com",
        Mark: IconMail,
    },
    {
        label: "Source code for this site on GitHub",
        href: "https://github.com/thelegend107/portfolio",
        Mark: SiGithub,
    },
    {
        label: "Moe Ayoub on Salesforce Trailblazer",
        href: "https://www.salesforce.com/trailblazer/thelegend107",
        Mark: SiSalesforce,
    },
]

function BrandLink({
    label,
    href,
    children,
}: {
    label: string
    href: string
    children: ReactNode
}) {
    const isExternal = href.startsWith("http")

    return (
        <li>
            <a
                href={href}
                aria-label={label}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="ink-brand-link"
            >
                {children}
            </a>
        </li>
    )
}

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-top">
                <ScrollToTop />
            </div>
            <div className="page-frame flex flex-col gap-3 pb-5 pt-9 md:flex-row md:items-end md:justify-between md:pt-6">
                <div>
                    <div className="flex flex-wrap items-center gap-x-2">
                        <p>Built with</p>
                        <ul className="flex flex-wrap">
                            {stackLinks.map(({ label, href, Mark }) => (
                                <BrandLink key={href} label={label} href={href}>
                                    <Mark size={16} aria-hidden />
                                </BrandLink>
                            ))}
                        </ul>
                    </div>
                    <p className="flex flex-wrap items-center gap-2">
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
                <div className="md:text-right">
                    <ul className="-ml-3.5 flex flex-wrap md:-mr-3.5 md:ml-0 md:justify-end">
                        {profileLinks.map(({ label, href, Mark }) => (
                            <BrandLink key={href} label={label} href={href}>
                                <Mark size={16} aria-hidden />
                            </BrandLink>
                        ))}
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
            </div>
        </footer>
    )
}
