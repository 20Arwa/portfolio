import { getTranslations } from 'next-intl/server'
import { projects } from '@/data/projects'
import Image from 'next/image'
import { Button } from './ui/button'
import { ExternalLink, PlayCircle } from 'lucide-react'
import { SiGithub,} from "react-icons/si";
import AnimatedButton from './animation/AnimatedButton'
import StaggerAnimation from './animation/StaggerAnimation'


const Projects = async () => {
    const text = await getTranslations("Projects")

    return (
        <section id='projects' className='section-container bg-background'>
            <h2 className='title'>{text("title")}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {projects.map((project, index) => (
                    <StaggerAnimation key={project.id} index={index} className="bg-card rounded-md">
                        <div className='h-45'>
                            <Image src={project.image} alt={project.id} width={200} height={100} className='w-full h-full rounded-t-md'></Image>
                        </div>
                        <div className="p-4   h-[calc(100%-180px)] flex flex-col justify-between gap-4">
                            <div className=' space-y-4'>
                                <div className='flex justify-between items-center text-xl font-bold'>
                                    <h3 className='text-primary-foreground'>{text(`${project.id}.title`)}</h3>
                                    <span>{project.year}</span>
                                </div>
                                <p>{text(`${project.id}.description`)}</p>
                            </div>
                            <div className='space-y-4'>
                                <div className='flex gap-2'>
                                    {project.github && 
                                        <AnimatedButton>
                                            <Button  variant={"gradient"}>
                                                <a href={project.github} target='_blank' className='link-button leading-none'>
                                                    <SiGithub></SiGithub>
                                                    {text("github")}
                                                </a>
                                            </Button>    
                                        </AnimatedButton>
                                    }
                                    {project.liveDemo && 
                                        <AnimatedButton>
                                            <Button variant={"gradient"}>
                                                <a href={project.liveDemo} target='_blank' className='link-button leading-none'>
                                                    <ExternalLink></ExternalLink>
                                                    {text("liveDemo")}
                                                </a>
                                            </Button>    
                                        </AnimatedButton>
                                        }
                                    {project.videoDemo && 
                                        <AnimatedButton>
                                            <Button variant={"gradient"}>
                                                <a href={project.videoDemo} target='_blank' className='link-button leading-none'>
                                                    <PlayCircle></PlayCircle>
                                                    {text("videoDemo")}
                                                </a>
                                            </Button>    
                                        </AnimatedButton>
                                        }
                                </div>
                                <div>
                                    <h4>Technologies:</h4>
                                    <ul className='flex flex-wrap gap-2 mt-2'>
                                        {project.technologies.map((tech) => (
                                            <li key={tech} className='text-sm border-[1.5px] border-primary rounded-xl p-1.5 px-2 h-9 inline-flex items-center justify-center'>{tech}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </StaggerAnimation>
                ))}
            </div>
        </section>
    )
}

export default Projects