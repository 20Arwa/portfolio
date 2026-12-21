import { getTranslations } from "next-intl/server"
import { contact } from "@/data/contact"
import { Mail } from "lucide-react"
import AnimatedSection from "./animation/AnimatedSection"

const Contact = async () => {
    const text = await getTranslations("Contact")
    const email = contact.find((item) => item.key === "email")
    const EmailIcon = email?.icon
    const socialLinks = contact.filter((item) => item.key !== "email")
    const emailAddress = email?.link.replace(/^mailto:/, "")

    return (
        <AnimatedSection id="contact" className="section-container bg-background-secondary">
            <div className="relative isolate mx-auto w-full max-w-7xl">
                <div className="pointer-events-none absolute start-1.5 -end-1.5 top-1.5 -bottom-1.5 rounded-2xl border border-accent/60 bg-secondary-foreground/20" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-2xl border border-accent/75 bg-primary px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
                    {/* <svg
                        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-36 w-52 -translate-x-1/2 -translate-y-1/2 text-accent lg:block"
                        viewBox="0 0 208 144"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path d="M10 136C23 75 59 25 113 13c36-8 70 3 88 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
                        <path d="M38 138c10-42 37-75 75-84 25-6 47 0 61 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
                    </svg> */}
                    <div className="relative z-10 grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
                    <div className="min-w-0 text-start">
                        <div className="mb-5 flex items-baseline gap-4">
                            <span className="text-xs font-semibold tracking-[0.2em] text-primary-foreground/75" aria-hidden="true">04</span>
                            <h2 className="title !mb-0 inline-flex items-center gap-3 text-primary-foreground">
                                <Mail className="size-4 shrink-0 text-primary-foreground/75" strokeWidth={1.75} aria-hidden="true" />
                                {text("title")}
                            </h2>
                        </div>
                        {email && emailAddress && EmailIcon && (
                            <a
                                href={email.link}
                                className="inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 border-b border-accent pb-2.5 text-lg font-semibold text-primary-foreground transition-colors hover:border-primary-foreground hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground sm:text-2xl"
                            >
                                <EmailIcon size={23} color={email.color} aria-hidden="true" />
                                <span className="break-all">{emailAddress}</span>
                            </a>
                        )}
                    </div>

                    <nav aria-label={text("title")} className="flex flex-wrap gap-3">
                        {socialLinks.map((item) => {
                            const Icon = item.icon
                            const label = item.key.charAt(0).toUpperCase() + item.key.slice(1)

                            return (
                                <a
                                    key={item.key}
                                    href={item.link.trim()}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={label}
                                    className="flex size-11 items-center justify-center rounded-lg border border-accent/70 bg-background-secondary transition-[translate,scale,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:-translate-y-[3px] [@media(hover:hover)]:hover:scale-[1.08] [@media(hover:hover)]:hover:border-primary-foreground/70 [@media(hover:hover)]:hover:bg-[color-mix(in_srgb,var(--background-secondary)_50%,var(--accent))] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
                                >
                                    <Icon size={20} color={item.color} aria-hidden="true" />
                                </a>
                            )
                        })}
                    </nav>
                    </div>
                </div>
            </div>
        </AnimatedSection>
    )
}

export default Contact
