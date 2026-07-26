"use client"

import { useLocale } from "next-intl"
import { Button } from "./ui/button"
import { usePathname, useRouter } from "@/i18n/navigation"

const LanguageSwitcher = () => {
    const locale = useLocale()
    const pathname = usePathname()
    const router = useRouter()

    return (
        <div className="flex items-center gap-x-1.5">
            <Button 
                onClick={() => router.replace(pathname, {locale : "ar"})}
                className={`h-fit px-1.5 py-0.5 border border-primary duration- rounded-sm 
                    ${locale === "ar" ? "gradient-button" : "bg-transparent"}`}
                >
                AR
            </Button>
            |
            <Button onClick={() => router.replace(pathname, {locale : "en"})}
                className={`h-fit px-1.5 py-0.5 border border-primary rounded-sm 
                ${locale === "en" ? "gradient-button" : "bg-transparent"}`}
            >
                EN
            </Button>
        </div>
    )
}

export default LanguageSwitcher