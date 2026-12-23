import HeroBasin from "@/components/inkBasin/HeroBasin"
import SkillSets from "@/components/skillSets"
import Projects from "@/components/projects"
import AboutMe from "@/components/aboutMe"
import Experience from "@/components/experience"
import SectionHeading from "@/components/sectionHeading"

export default function Index() {
    return (
        <>
            <HeroBasin />
            <div className="page-frame flex flex-col gap-20 pb-16 pt-6 md:gap-28 md:pb-20">
                <section id="experience">
                    <SectionHeading
                        title="Experience"
                        lede="AgTerra Technologies since May 2024. Raven Industries before that."
                    />
                    <Experience />
                </section>
                <section id="projects">
                    <SectionHeading
                        title="Selected work"
                        lede="Personal projects, designed and built end to end."
                    />
                    <Projects />
                </section>
                <section id="skills">
                    <SectionHeading title="Skills" />
                    <SkillSets />
                </section>
                <section id="about">
                    <SectionHeading title="About" />
                    <AboutMe />
                </section>
            </div>
        </>
    )
}
