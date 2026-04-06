"use client"

import {useState} from "react"
import {ChevronDown, Globe} from "lucide-react"
import {useLanguage} from "@/components/language/language-provider"
import {Button} from "@/components/ui/button"
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import {useTranslations} from "next-intl"

const languageNames = {
    "pt-PT": "Português (Portugal)",
    "pt-BR": "Português (Brasil)",
    en: "English",
}

const flagEmojis = {
    "pt-PT": "🇵🇹",
    "pt-BR": "🇧🇷",
    en: "🇬🇧",
}

export function LanguageSelector() {
    const { locale, changeLocale } = useLanguage()
    const [open, setOpen] = useState(false)
    const t = useTranslations("LanguageSelector")

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-2 p-5 text-md">
                    <Globe className="h-4 w-4 text-primary ml-2"/>
                    <span className="hidden sm:inline">{languageNames[locale as keyof typeof languageNames]}</span>
                    <span className="sm:hidden">{flagEmojis[locale as keyof typeof flagEmojis]}</span>
                    <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[240px] z-100">
                <DropdownMenuItem
                    className={"flex items-center justify-between px-4 py-3 text-md " + (locale === "pt-PT" ? "bg-secondary text-primary font-medium" : "")}
                    onClick={() => {
                        changeLocale("pt-PT")
                        setOpen(false)
                    }}
                >
                    <div className="flex items-center gap-2">
                        <span>🇵🇹</span> {t("portuguese-pt")}
                    </div>
                </DropdownMenuItem>
                <DropdownMenuItem
                    className={"flex items-center justify-between px-4 py-3 text-md " + (locale === "pt-BR" ? "bg-secondary text-primary font-medium" : "")}
                    onClick={() => {
                        changeLocale("pt-BR")
                        setOpen(false)
                    }}
                >
                    <div className="flex items-center gap-2">
                        <span>🇧🇷</span> {t("portuguese-br")}
                    </div>
                </DropdownMenuItem>
                <DropdownMenuItem
                    className={"flex items-center justify-between px-4 py-3 text-md " + (locale === "en" ? "bg-secondary text-primary font-medium" : "")}
                    onClick={() => {
                        changeLocale("en")
                        setOpen(false)
                    }}
                >
                    <div className="flex items-center gap-2">
                        <span>🇬🇧</span> {t("english")}
                    </div>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
