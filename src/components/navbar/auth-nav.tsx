"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useTranslations } from "next-intl"

export function AuthNav() {
    const t = useTranslations("Auth")

    // Mock authentication state - in a real app, this would come from your auth provider
    const isLoggedIn = false

    if (isLoggedIn) {
        return (
            <Button variant="outline" asChild>
                <Link href="/profile">{t("profile")}</Link>
            </Button>
        )
    }

    return (
        <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" asChild>
                <Link href="/login">{t("login")}</Link>
            </Button>
            <Button asChild>
                <Link href="/register">{t("register")}</Link>
            </Button>
        </div>
    )
}
