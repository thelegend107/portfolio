const roles = [
    {
        company: "AgTerra Technologies",
        title: "Software Developer",
        location: "Sheridan, WY",
        dates: "May 2024 - Present",
        bullets: [
            "MapItFast iOS (.NET): interface work, crash and background stability, and form/sync reliability for field releases.",
            "Offline-first field mapping app in SwiftUI: project sync, vector layersets, data-logger capture, and multi-object map editing against AgTerra services.",
            "Self-service admin so clients manage users and permissions, using React, Tailwind CSS, and a\u00A0.NET 8 API.",
            "ASP.NET interfaces with SASS and jQuery; support-ticket workflows automated through a Trello integration.",
            "Database logging library on .NET Standard 2.0 and SQL Server.",
            "Enterprise site modernization: database restructuring and UI, with SQL Server, SASS, and Blazor.",
        ],
    },
    {
        company: "Raven Industries",
        title: "Software Developer",
        location: "Sioux Falls, SD",
        dates: "Oct 2020 - Sep 2023",
        bullets: [
            "Integrated the e-commerce site with Raven's ERP using C#, Azure Web Apps, Service Bus queues, WebJobs, SQL Server, and Oracle.",
            "Integrated Salesforce with the ERP using C#, Boomi, and Oracle, then replaced that path with a\u00A0.NET SOAP library and console apps that sync the two systems.",
            "Integrated Ivanti tickets with Azure DevOps using .NET 6.",
            "Built Salesforce LWC, Aura, and Apex for Raven's CRM processes.",
        ],
    },
]

export default function Experience() {
    return (
        <div className="flex flex-col gap-4 md:gap-5">
            {roles.map((role) => (
                <article
                    key={role.company}
                    className="experience-role ink-surface page-split"
                >
                    <header className="experience-header">
                        <h3 className="type-subtitle">{role.company}</h3>
                        <p className="mt-1 font-medium">{role.title}</p>
                        <p className="meta mt-1.5">
                            {role.dates}
                            <br />
                            {role.location}
                        </p>
                    </header>
                    <ul className="experience-bullets type-body">
                        {role.bullets.map((text) => (
                            <li key={text}>{text}</li>
                        ))}
                    </ul>
                </article>
            ))}
        </div>
    )
}
