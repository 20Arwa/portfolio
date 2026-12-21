import { getTranslations } from 'next-intl/server'
import { skills } from '@/data/skills'
import { Code2 } from 'lucide-react'
import StaggerAnimation from './animation/StaggerAnimation';

type SkillEntry = (typeof skills)[number]

const SkillItem = ({ skill, label, index }: { skill: SkillEntry; label: string; index: number }) => {
    const Icon = skill.icon

    return (
    <StaggerAnimation index={index} delay={0.035} maxDelay={0.35}>
        <div role="listitem" className="group relative flex min-h-14 items-center overflow-visible rounded-s-[50px] rounded-e-[10px] border-2 border-chart-3 bg-secondary py-2 ps-[60px] pe-3 text-muted-foreground
            transition-[translate,scale,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:-translate-y-[3px] [@media(hover:hover)]:hover:scale-[1.025] [@media(hover:hover)]:hover:border-secondary-foreground [@media(hover:hover)]:hover:bg-[color-mix(in_srgb,var(--background-secondary)_50%,var(--accent)_50%)] active:translate-y-0 active:scale-100 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100
            before:content-[''] before:absolute before:end-[-1.5px] before:top-1/2 before:-translate-y-1/2 before:h-[calc(100%+2px)] before:w-[5px] before:rounded-[10px] before:bg-primary before:pointer-events-none before:transition-colors before:duration-300">
            <span className="absolute start-7 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-chart-3 bg-background transition-[color,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover:border-secondary-foreground [@media(hover:hover)]:group-hover:bg-[color-mix(in_srgb,var(--background-secondary)_50%,var(--accent)_50%)] ltr:-translate-x-1/2 rtl:translate-x-1/2">
                <Icon className="size-5" color={skill.color} aria-hidden="true" />
            </span>
            <span className="min-w-0 break-words text-[13px] font-semibold leading-4 sm:text-sm sm:leading-5">{label}</span>
        </div>
    </StaggerAnimation>
    )
}

const Skills = async () => {
    const text = await getTranslations("Skills")
    const frontendSkills = skills.filter((skill) => skill.group === "frontend")
    const backendSkills = skills.filter((skill) => skill.group === "backend")
    const toolSkills = skills.filter((skill) => skill.group === "tools")

    return (
        <section className='section-container bg-background-secondary' id='skills'>
            <div className="flex items-baseline gap-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground" aria-hidden="true">02</span>
                <h2 className='title inline-flex items-center gap-3'>
                    <Code2 className="size-4 shrink-0 text-primary/75" strokeWidth={1.75} aria-hidden="true" />
                    {text("title")}
                </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.8fr)] lg:gap-10">
                <section aria-labelledby="frontend-skills-title">
                    <h3 id="frontend-skills-title" className="mb-4 flex items-center gap-2 border-b border-primary/30 pb-2 text-lg font-semibold text-secondary-foreground">
                        <span className="h-[3px] w-8 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                        {text("frontend")}
                    </h3>
                    <div role="list" className="grid grid-cols-2 gap-2.5 gap-x-3.5">
                        {frontendSkills.map((skill, index) => (
                            <SkillItem
                                key={skill.key}
                                skill={skill}
                                index={index}
                                label={skill.key === "tailwind" ? "Tailwind CSS" : skill.key.charAt(0).toUpperCase() + skill.key.slice(1)}
                            />
                        ))}
                    </div>
                </section>

                <div className="grid content-start gap-7 sm:grid-cols-2 lg:grid-cols-1">
                    <section aria-labelledby="backend-skills-title">
                        <h3 id="backend-skills-title" className="mb-4 flex items-center gap-2 border-b border-primary/30 pb-2 text-lg font-semibold text-secondary-foreground">
                            <span className="h-[3px] w-8 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                            {text("backend")}
                        </h3>
                        <div role="list" className="grid gap-2.5">
                            {backendSkills.map((skill, index) => (
                                <SkillItem
                                    key={skill.key}
                                    skill={skill}
                                    index={index + frontendSkills.length}
                                    label={skill.key === "nodejs" ? "Node.js" : "Express.js"}
                                />
                            ))}
                        </div>
                    </section>

                    <section aria-labelledby="tools-skills-title">
                        <h3 id="tools-skills-title" className="mb-4 flex items-center gap-2 border-b border-primary/30 pb-2 text-lg font-semibold text-secondary-foreground">
                            <span className="h-[3px] w-8 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                            {text("tools")}
                        </h3>
                        <div role="list" className="grid gap-2.5">
                            {toolSkills.map((skill, index) => (
                                <SkillItem
                                    key={skill.key}
                                    skill={skill}
                                    index={index + frontendSkills.length + backendSkills.length}
                                    label={skill.key === "github" ? "GitHub" : "Git"}
                                />
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </section>
    )
}

export default Skills
