import { publicSkillGroups } from "@/data/fallbacks"
import Skill from "@/components/skillSets/skill"
import SkillCategory from "@/components/skillSets/skillCategory"

export default function SkillSets() {
    return publicSkillGroups.map((group) => (
        <SkillCategory key={group.name} name={group.name}>
            {group.names.map((name) => (
                <Skill key={name} name={name} />
            ))}
        </SkillCategory>
    ))
}
