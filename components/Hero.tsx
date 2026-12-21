"use client"
import { useTranslations  } from "next-intl"
import { Button } from "./ui/button";
import { motion, useReducedMotion } from "framer-motion"
import AnimatedButton from "./animation/AnimatedButton";
import { ArrowDownToLine, FolderOpen } from "lucide-react";
import { useLocale } from "next-intl";

const Hero = () => {
    const text = useTranslations("Hero")
    const locale = useLocale()
    const shouldReduceMotion = useReducedMotion()

    return (
        <section id="home" className="min-h-screen gradient-hero pt-20">
            <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
                <motion.div
                    data-motion-reveal
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.575, ease: "easeOut" }}
                    className="space-y-1.5 section-container text-start"
                >
                    <h2 className="text-4xl font-bold text-muted-foreground">{text("title")}</h2>
                    <h1 className={`my-5 py-1 text-5xl font-extrabold text-secondary-foreground ${locale === "ar" ? "leading-[1.2]" : ""}`}>
                        {text("sub-title")}
                    </h1>
                    <p className="text-lg text-muted-foreground">{text("about")}</p>
                    <div className="mt-5 flex flex-wrap gap-2 text-foreground">
                        <AnimatedButton>
                            <Button asChild variant={"gradient"} className="">
                                <a href="#projects" className="link-button">
                                    <FolderOpen></FolderOpen>
                                    {text("projects-btn")}
                                </a>
                            </Button>
                        </AnimatedButton>
                        <AnimatedButton>
                            <Button asChild variant={"gradient"}>
                                <a href="/Arwa-Mohammad-CV.pdf" download className="link-button">
                                    <ArrowDownToLine></ArrowDownToLine>
                                    {text("resume-btn")}
                                </a>
                            </Button>
                        </AnimatedButton>
                    </div>
                </motion.div>

                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.7,
                        delay: 0.15,
                        ease: "easeOut",
                    }}
                >
                <div className="group/monogram relative mx-auto flex aspect-square w-full max-w-[18rem] scale-[0.85] items-center justify-center sm:max-w-[22rem] lg:max-w-[30rem]" aria-hidden="true">
                    <svg className="absolute inset-0 z-0 size-full" viewBox="0 0 240 240" fill="none" aria-hidden="true">
                        <g className="[transform-box:view-box] [transform-origin:50%_50%] transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:rotate-[3deg] motion-reduce:transition-none motion-reduce:group-hover/monogram:rotate-0">
                            <path
                                d="M 32.3 127.7 A 88 88 0 0 1 142.8 35"
                                stroke="var(--chart-3)"
                                strokeWidth="1.25"
                                strokeOpacity="0.5"
                                strokeLinecap="round"
                            />
                        </g>
                        <g className="[transform-box:view-box] [transform-origin:50%_50%] transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:rotate-[3deg] motion-reduce:transition-none motion-reduce:group-hover/monogram:rotate-0">
                            <path
                                d="M 207.7 112.3 A 88 88 0 0 1 97.2 205"
                                stroke="var(--chart-3)"
                                strokeWidth="1.25"
                                strokeOpacity="0.5"
                                strokeLinecap="round"
                            />
                        </g>
                    </svg>
                    <svg className="absolute right-[17%] top-[20%] z-20 size-7 text-secondary-foreground/85 transition-[translate,scale,color,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:translate-x-[6px] [@media(hover:hover)]:group-hover/monogram:translate-y-[5px] [@media(hover:hover)]:group-hover/monogram:scale-[1.08] [@media(hover:hover)]:group-hover/monogram:text-primary [@media(hover:hover)]:group-hover/monogram:drop-shadow-[0_0_4px_var(--accent)] motion-reduce:transition-none motion-reduce:group-hover/monogram:translate-x-0 motion-reduce:group-hover/monogram:translate-y-0 motion-reduce:group-hover/monogram:scale-100" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 0.75 9.8 6.2 15.25 8 9.8 9.8 8 15.25 6.2 9.8.75 8 6.2 6.2 8 .75Z" fill="currentColor" />
                    </svg>
                    <svg className="absolute bottom-[20%] left-[17%] z-20 size-5.5 text-secondary-foreground/85 transition-[translate,scale,color,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:-translate-x-[6px] [@media(hover:hover)]:group-hover/monogram:-translate-y-[5px] [@media(hover:hover)]:group-hover/monogram:scale-[1.08] [@media(hover:hover)]:group-hover/monogram:text-primary [@media(hover:hover)]:group-hover/monogram:drop-shadow-[0_0_4px_var(--accent)] motion-reduce:transition-none motion-reduce:group-hover/monogram:translate-x-0 motion-reduce:group-hover/monogram:translate-y-0 motion-reduce:group-hover/monogram:scale-100" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 0.75 9.8 6.2 15.25 8 9.8 9.8 8 15.25 6.2 9.8.75 8 6.2 6.2 8 .75Z" fill="currentColor" />
                    </svg>
                    <div className="absolute z-[5] aspect-square w-[66%] translate-x-[3px] translate-y-[5px] rounded-full bg-accent/55 shadow-[0_8px_16px_rgba(85,59,84,0.10)]" />
                    <div className="relative z-10 flex aspect-square w-[64%] items-center justify-center overflow-hidden rounded-full border border-primary/25 bg-[radial-gradient(circle_at_32%_24%,color-mix(in_srgb,var(--secondary)_90%,var(--accent)_10%)_0%,var(--secondary)_55%,color-mix(in_srgb,var(--secondary)_80%,var(--accent))_100%)] shadow-[0_12px_24px_-7px_color-mix(in_srgb,var(--secondary-foreground)_30%,transparent),0_0_32px_4px_color-mix(in_srgb,var(--accent)_45%,transparent),inset_0_3px_9px_color-mix(in_srgb,color-mix(in_srgb,var(--secondary)_85%,var(--accent)_15%)_65%,transparent),inset_0_-6px_12px_color-mix(in_srgb,var(--secondary-foreground)_13%,transparent)] transition-[translate,scale,box-shadow] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:-translate-y-[3px] [@media(hover:hover)]:group-hover/monogram:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover/monogram:translate-y-0 motion-reduce:group-hover/monogram:scale-100">
                        <span className="pointer-events-none absolute -inset-y-[40%] -left-[65%] z-20 w-[35%] rotate-[35deg] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 blur-[3px] transition-[left,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:left-[135%] [@media(hover:hover)]:group-hover/monogram:opacity-100 motion-reduce:transition-none motion-reduce:group-hover/monogram:opacity-0" />
                            <span className="relative inline-block font-serif text-[clamp(5.75rem,15.5vw,9.5rem)] md:text-[clamp(5.25rem,11vw,7rem)] lg:text-[clamp(5.75rem,15.5vw,9.5rem)] tracking-[-0.08em] leading-none text-primary transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:group-hover/monogram:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover/monogram:scale-100">
                                AM
                            </span>
                    </div>
                </div>

                    
                </motion.div>

            </div>
        </section>
    )
}

export default Hero
