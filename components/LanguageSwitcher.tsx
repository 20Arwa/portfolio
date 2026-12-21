"use client"

import { useLocale } from "next-intl"
import { Button } from "./ui/button"
import { usePathname, useRouter } from "@/i18n/navigation"

const LanguageSwitcher = () => {
    const locale = useLocale()
    const pathname = usePathname()
    const router = useRouter()
    const buttonClass = "h-fit rounded-sm border px-1.5 py-0.5 transition-[translate,scale,background-color,color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-secondary-foreground motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:active:scale-100"

    return (
        <div className="flex shrink-0 items-center gap-x-1.5">
            <Button 
                type="button"
                aria-pressed={locale === "ar"}
                onClick={() => router.replace(pathname, {locale : "ar"})}
                className={`${buttonClass}
                    ${locale === "ar"
                        ? "border-secondary-foreground bg-secondary-foreground text-primary-foreground"
                        : "border-primary/45 bg-background-secondary text-secondary-foreground [@media(hover:hover)]:hover:bg-accent/40 [@media(hover:hover)]:hover:text-secondary-foreground"}`}
                >
                AR
            </Button>
            |
            <Button
                type="button"
                aria-pressed={locale === "en"}
                onClick={() => router.replace(pathname, {locale : "en"})}
                className={`${buttonClass}
                    ${locale === "en"
                        ? "border-secondary-foreground bg-secondary-foreground text-primary-foreground"
                        : "border-primary/45 bg-background-secondary text-secondary-foreground [@media(hover:hover)]:hover:bg-accent/40 [@media(hover:hover)]:hover:text-secondary-foreground"}`}
            >
                EN
            </Button>
        </div>
    )
}

export default LanguageSwitcher
