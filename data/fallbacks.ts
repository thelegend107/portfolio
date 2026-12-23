import type AboutMeDb from "@/types/aboutMe"
import type ProjectDb from "@/types/project"

export const fallbackProjects: ProjectDb[] = [
    {
        id: 3,
        name: "moviesApp",
        description:
            "Browse and search films. Built with Nuxt, TypeScript, and Tailwind.",
        repoLink: "https://github.com/thelegend107/moviesApp",
        link: "https://moviesapp.thelegend107.com",
        imageLink: "/projects/moviesapp.webp",
        createdDate: new Date("2024-12-10T10:10:00-06:00"),
    },
    {
        id: 2,
        name: "fakeStore",
        description:
            "Product catalog and cart. Built with Vue, SASS, Azure, and Supabase.",
        repoLink: "https://github.com/thelegend107/fakeStore",
        link: "https://fakestore.thelegend107.com",
        imageLink: "/projects/fakestore.webp",
        createdDate: new Date("2023-12-30T01:51:00-06:00"),
    },
    {
        id: 1,
        name: "resumeWebsite",
        description:
            "Online resume with PDF export. Built with Vue, SASS, .NET, and Azure.",
        repoLink: "https://github.com/thelegend107/ResumeWebsite",
        link: "https://resume.thelegend107.com",
        imageLink: "/projects/resumewebsite.webp",
        createdDate: new Date("2023-11-04T03:48:00-05:00"),
    },
]

export const fallbackAboutMe: AboutMeDb[] = [
    {
        id: 1,
        description:
            "Full-Stack Engineer in Sheridan, Wyoming. Currently building field and admin software at AgTerra Technologies: MapItFast on iOS, native SwiftUI development, and React/.NET admin surfaces.",
        displayOrder: 1,
    },
    {
        id: 2,
        description:
            "Previously systems integration at Raven Industries: ERP, Salesforce, Azure, and Boomi work that made the current role possible.",
        displayOrder: 2,
    },
]

export const publicSkillGroups: { name: string; names: string[] }[] = [
    {
        name: "Languages",
        names: [
            "C#",
            "TypeScript",
            "Swift",
            "JavaScript",
            "HTML",
            "CSS",
        ],
    },
    {
        name: "Frameworks",
        names: [
            "React",
            ".NET",
            "SwiftUI",
            "ASP.NET",
            "jQuery",
            "Blazor",
            "Tailwind CSS",
            "SASS",
            "Next.js",
            "Vue.js",
            "Nuxt.js",
            "Node.js",
        ],
    },
    {
        name: "Cloud & Data",
        names: [
            "SQL Server",
            "Azure",
            "Postgres",
            "Supabase",
            "Salesforce",
            "Oracle SQL",
            "Boomi",
        ],
    },
    {
        name: "Platforms",
        names: ["Azure DevOps", "Linux", "Windows Server"],
    },
    {
        name: "Tools",
        names: ["Git", "Visual Studio", "VS Code"],
    },
]
