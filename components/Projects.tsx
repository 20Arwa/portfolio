import { getTranslations } from 'next-intl/server'
import { projects } from '@/data/projects'
import Image from 'next/image'
import { Button } from './ui/button'
import { ExternalLink, FolderKanban, PlayCircle } from 'lucide-react'
import { SiGithub } from "react-icons/si";
import StaggerAnimation from './animation/StaggerAnimation'


const Projects = async () => {
    const text = await getTranslations("Projects")
    const actionButtonClass = "transition-[translate,scale,filter,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:scale-[1.065] [@media(hover:hover)]:hover:brightness-105 [@media(hover:hover)]:hover:shadow-md [@media(hover:hover)]:hover:shadow-secondary-foreground/25 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:hover:brightness-100 motion-reduce:hover:shadow-none motion-reduce:active:scale-100"

    return (
        <section id='projects' className='section-container bg-background'>
            <div className="flex items-baseline gap-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground" aria-hidden="true">03</span>
                <h2 className='title inline-flex items-center gap-3'>
                    <FolderKanban className="size-4 shrink-0 text-primary/75" strokeWidth={1.75} aria-hidden="true" />
                    {text("title")}
                </h2>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 md:auto-rows-fr md:grid-cols-2 lg:gap-8">
                {projects.map((project, index) => (
                        <StaggerAnimation key={project.id} index={index} delay={0.04} maxDelay={0.12} className="h-full">
                        <article className="group/project-card relative flex h-full flex-col overflow-hidden rounded-xl border border-accent bg-secondary shadow-sm shadow-secondary-foreground/10 transition-[translate,scale,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:scale-[1.015] [@media(hover:hover)]:hover:border-secondary-foreground [@media(hover:hover)]:hover:shadow-md [@media(hover:hover)]:hover:shadow-secondary-foreground/15 focus-within:border-secondary-foreground focus-within:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100">
                            <div className="relative isolate aspect-[2/1] bg-background-secondary">
                                <div className="pointer-events-none absolute start-3.5 end-1 top-3.5 bottom-1 z-0 rounded-xl border border-primary/55 bg-accent/75" aria-hidden="true" />
                                <div className="absolute inset-2.5 z-10 overflow-hidden rounded-xl border-2 border-primary/65 bg-background-secondary sm:inset-3">
                                    <Image
                                        src={project.image}
                                        alt={project.id}
                                        width={200}
                                        height={100}
                                        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                                        className="h-full w-full object-contain"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                <div className="flex items-start justify-between gap-4">
                                    <h3 className="text-xl font-bold leading-snug text-card-foreground sm:text-2xl">
                                        {text(`${project.id}.title`)}
                                    </h3>
                                    <span className="shrink-0 pt-1 text-sm font-medium text-muted-foreground">
                                        {project.year}
                                    </span>
                                </div>

                                <p className="mt-3 text-sm leading-7 text-foreground sm:text-base sm:leading-7">
                                    {text(`${project.id}.description`)}
                                </p>

                                <div className="mt-auto pt-6">
                                    <div className="border-t border-accent/70 pt-4">
                                        <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                            {text('technologies')}:
                                        </h4>
                                        <ul className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <li key={tech} className="rounded-md bg-background px-2.5 py-1 text-xs font-medium text-secondary-foreground sm:text-sm">
                                                    {tech}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                                        {project.github && (
                                            <Button asChild variant="gradient" size="sm" className={actionButtonClass}>
                                                <a href={project.github} target="_blank" rel="noreferrer" className="link-button">
                                                    <SiGithub aria-hidden="true" />
                                                    {text("github")}
                                                </a>
                                            </Button>
                                        )}
                                        {project.liveDemo ? (
                                            <Button asChild variant="gradient" size="sm" className={actionButtonClass}>
                                                <a href={project.liveDemo} target="_blank" rel="noreferrer" className="link-button">
                                                    <ExternalLink aria-hidden="true" />
                                                    {text("liveDemo")}
                                                </a>
                                            </Button>
                                        ) : project.videoDemo ? (
                                            <Button asChild variant="gradient" size="sm" className={actionButtonClass}>
                                                <a href={project.videoDemo} target="_blank" rel="noreferrer" className="link-button">
                                                    <PlayCircle aria-hidden="true" />
                                                    {text("videoDemo")}
                                                </a>
                                            </Button>
                                        ) : null}
                                    </div>
                                </div>
                            </div>
                        </article>
                    </StaggerAnimation>
                ))}
            </div>
        </section>
    )
}

export default Projects
