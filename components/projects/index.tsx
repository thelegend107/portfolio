import { createClient } from "@/utils/supabase/server"
import type ProjectDb from "@/types/project"
import { fallbackProjects } from "@/data/fallbacks"
import Project from "@/components/projects/project"

export default async function Projects() {
    let projects: ProjectDb[] = fallbackProjects
    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .schema("portfolio")
            .from("projects")
            .select()
            .order("id", { ascending: false })
        if (!error && data?.length) projects = data
    } catch {
        projects = fallbackProjects
    }

    return (
        <div className="project-list">
            {projects.map((p, index) => (
                <Project
                    key={p.id}
                    project={p}
                    isWide={
                        index === 0 ||
                        (index === projects.length - 1 && index % 2 === 1)
                    }
                />
            ))}
        </div>
    )
}
