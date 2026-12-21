import { Globe, GraduationCap, UserRound } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { AnimatedReveal } from "./animation/AnimatedSection"

const About = async () => {
    const text = await getTranslations("About")
    const languageRows = (["arabic", "english"] as const).map((key) => {
        const [name, ...proficiency] = text(key).split(" - ")
        return { name, proficiency: proficiency.join(" - ") }
    })

    return (
        <section className="section-container bg-background" id="about">
            <AnimatedReveal>
                <div className="flex items-baseline gap-4">
                <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground" aria-hidden="true">01</span>
                <h2 className="title inline-flex items-center gap-3">
                    <UserRound className="size-4 shrink-0 text-primary/75" strokeWidth={1.75} aria-hidden="true" />
                    {text("title")}
                </h2>
                <span className="mb-14 h-[3px] w-9 rounded-full bg-primary/80" aria-hidden="true" />
                </div>
            </AnimatedReveal>
            <div className="flex flex-col gap-12 sm:flex-row">
                <AnimatedReveal className="sm:w-1/2" delay={0.12}>
                    <div className="relative space-y-6 after:hidden sm:after:absolute sm:after:inset-y-0 sm:after:-inset-e-5 sm:after:block sm:after:w-0.5 sm:after:bg-accent/70">
                        <p className="border-s-2 border-accent ps-5 text-lg font-medium leading-8 text-foreground">
                            {text("des1")}
                        </p>
                        <p className="border-s-2 border-transparent ps-5 text-base leading-7 text-muted-foreground">
                            {text("des2")}
                        </p>
                    </div>
                </AnimatedReveal>

                <AnimatedReveal className="sm:w-1/2" delay={0.28}>
                <div className="relative isolate">
                    <div className="pointer-events-none absolute -inset-x-3 -inset-y-2 z-0 rounded-2xl border border-accent/75 bg-secondary/70" aria-hidden="true" />

                    <div className="relative z-10 space-y-7">
                        <div className="pt-1">
                            <div className="flex items-center gap-2 text-primary">
                                <GraduationCap size={20} aria-hidden="true" />
                                <h3 className="text-lg font-bold">{text("education")}</h3>
                            </div>
                            <p className="mt-4 text-xl font-semibold leading-7 text-foreground">{text("degree")}</p>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">{text("honors")}</p>
                            <p className="mt-4 inline-flex border-s-2 border-primary bg-background px-3 py-2 text-sm font-semibold text-secondary-foreground">
                                {text("gpa")}
                            </p>
                        </div>

                        <div className="border-t border-border pt-4">
                            <div className="mb-2 flex items-center gap-2 text-primary">
                                <Globe size={18} aria-hidden="true" />
                                <h3 className="text-lg font-bold">{text("languages")}</h3>
                            </div>
                            <ul className="divide-y divide-border">
                                {languageRows.map(({ name, proficiency }) => (
                                    <li key={name} className="flex items-baseline justify-between gap-4 py-3">
                                        <span className="font-semibold text-foreground">{name}</span>
                                        {proficiency && (
                                            <span className="flex items-baseline gap-2 text-sm text-muted-foreground">
                                                <span aria-hidden="true">-</span>
                                                <span>{proficiency}</span>
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
                </AnimatedReveal>
            </div>
        </section>
    )
}

export default About
