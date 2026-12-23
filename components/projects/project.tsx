import Image from "next/image"
import type ProjectDb from "@/types/project"
import LinkButton from "@/components/linkButton"
import { IconExternal, IconGithub } from "@/components/icons/InkIcon"

function hostLabel(link: string) {
    return link.replace(/^https?:\/\//, "").replace(/\/$/, "")
}

const wideSizes =
    "(min-width: 80rem) 690px, (min-width: 64rem) 56vw, calc(100vw - 3.75rem)"
const halfSizes =
    "(min-width: 80rem) 580px, (min-width: 48rem) 47vw, calc(100vw - 3.75rem)"

export default function Project({
    project,
    isWide,
}: {
    project: ProjectDb
    isWide: boolean
}) {
    const created = new Date(project.createdDate)
    const dateLabel = Number.isNaN(created.getTime())
        ? ""
        : created.toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
          })

    const screenshot = (
        <Image
            src={project.imageLink || "/og-image.webp"}
            alt={`Screenshot of ${project.name}`}
            fill
            sizes={isWide ? wideSizes : halfSizes}
            className="project-shot-image"
        />
    )

    return (
        <article
            className={`project-piece ink-surface${isWide ? " project-piece-wide" : ""}`}
        >
            {project.link ? (
                <a
                    className="project-shot"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                >
                    {screenshot}
                    <span className="sr-only">{" (opens in a new tab)"}</span>
                </a>
            ) : (
                <div className="project-shot">{screenshot}</div>
            )}
            <div className="project-copy">
                <div>
                    <h3 className="type-subtitle">{project.name}</h3>
                    {dateLabel ? <p className="meta">{dateLabel}</p> : null}
                </div>
                <p>{project.description}</p>
                <div className="btn-row">
                    {project.link ? (
                        <LinkButton href={project.link}>
                            <IconExternal size={16} />
                            {hostLabel(project.link)}
                        </LinkButton>
                    ) : null}
                    <LinkButton href={project.repoLink}>
                        {project.repoLink.includes("github") ? (
                            <IconGithub size={16} />
                        ) : null}
                        Code
                        <span className="sr-only">{` for ${project.name}`}</span>
                    </LinkButton>
                </div>
            </div>
        </article>
    )
}
