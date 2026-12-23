import { createClient } from "@/utils/supabase/server"
import { IconDownload, IconExternal } from "@/components/icons/InkIcon"
import gravatarProfilePic from "@/utils/gravatarProfilePic"
import Image from "next/image"
import LinkButton from "@/components/linkButton"
import type AboutMeDb from "@/types/aboutMe"
import { fallbackAboutMe } from "@/data/fallbacks"

export default async function AboutMe() {
    let aboutMeData: AboutMeDb[] = fallbackAboutMe
    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .schema("portfolio")
            .from("aboutMe")
            .select()
            .order("displayOrder", { ascending: true })
        if (!error && data?.length) aboutMeData = data
    } catch {
        aboutMeData = fallbackAboutMe
    }

    return (
        <div className="about-panel ink-surface">
            <Image
                className="about-portrait"
                src={gravatarProfilePic("mma.ayoub@outlook.com", 500)}
                width={220}
                height={220}
                alt="Portrait of Moe Ayoub"
            />
            <div className="about-copy">
                {aboutMeData.map((paragraph) => (
                    <p key={paragraph.id}>{paragraph.description}</p>
                ))}
                <div className="btn-row">
                    <LinkButton href="/moe.ayoub_resume.pdf">
                        <IconExternal size={16} />
                        View resume
                    </LinkButton>
                    <LinkButton href="/moe.ayoub_resume.pdf" download>
                        <IconDownload size={16} />
                        Download resume
                    </LinkButton>
                </div>
            </div>
        </div>
    )
}
