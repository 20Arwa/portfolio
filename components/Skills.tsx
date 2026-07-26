import { getTranslations } from 'next-intl/server'
import { skills } from '@/data/skills'
import StaggerAnimation from './animation/StaggerAnimation';

const Skills = async () => {
    const text = await getTranslations("Skills")

    return (
        <section className='section-container bg-background-secondary' id='skills'>
            <h2 className='title'>{text("title")}</h2> 
            <div className='w-[70%] flex flex-wrap justify-center gap-5 mx-auto'>
                {skills.map((skill, index) => {
                    const Icon = skill.icon
                    return (
                        <StaggerAnimation key={skill.key} index={index} delay={0.05} className='flex items-center justify-center min-w-24 gradient p-0.5 rounded-xl'>
                            <div className='w-full h-full space-y-2 p-3 text-center bg-background-secondary rounded-xl'>
                                <Icon className='text-2xl mx-auto mt-2' color={skill.color} />
                            <h3 className='text-lg'>{skill.key.charAt(0).toUpperCase() + skill.key.slice(1)}</h3>
                            </div>
                        </StaggerAnimation>
                    )
                }
                )}
            </div>
        </section>
    )
}

export default Skills