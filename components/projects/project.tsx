import Image from "next/image"
import type ProjectDb from "@/types/project"
import LinkButton from "@/components/linkButton"
import { IconExternal, IconGithub } from "@/components/icons/InkIcon"

function hostLabel(link: string) {
    return link.replace(/^https?:\/\//, "").replace(/\/$/, "")
}

export default function Project({ project }: { project: ProjectDb }) {
    const created = new Date(project.createdDate)
    const dateLabel = Number.isNaN(created.getTime())
        ? ""
        : created.toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
          })

    return (
        <article className="project-piece ink-surface">
            <div className="project-shot">
                <Image
                    src={project.imageLink || "/og-image.webp"}
                    alt={`Screenshot of ${project.name}`}
                    fill
                    sizes="(min-width: 64rem) 320px, (min-width: 48rem) 272px, calc(100vw - 3.5rem)"
                    className="project-shot-image"
                />
            </div>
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
