"use client"

import Link from "next/link"
import {usePathname} from "next/navigation"
import {Activity, Brain, Heart, Home, Menu, X, ClipboardList} from "lucide-react"
import {useState} from "react"
import {Button} from "@/components/ui/button"
import {cn} from "@/lib/utils"
import {LanguageSelector} from "@/components/language/language-selector"
import {useTranslations} from "next-intl"
import {AccessibilityControls} from "@/components/navbar/accessibility-controls"

export function Navigation() {

    const pathname = usePathname()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const t = useTranslations("Navigation")

    const routes = [
        {
            name: t("home"),
            path: "/",
            icon: <Home className="h-5 w-5 mr-2"/>,
        },
        // {
        //     name: t("dashboard"),
        //     path: "/dashboard",
        //     icon: <LayoutDashboard className="h-5 w-5 mr-2"/>,
        // },
        {
            name: t("physical"),
            path: "/physical",
            icon: <Activity className="h-5 w-5 mr-2"/>,
        },
        {
            name: t("cognitive"),
            path: "/cognitive",
            icon: <Brain className="h-5 w-5 mr-2"/>,
        },
        {
            name: t("assessments"),
            path: "/assessment",
            icon: <ClipboardList className="h-5 w-5 mr-2"/>,
        },
        // {
        //     name: t("mindfulness"),
        //     path: "/mindfulness",
        //     icon: <Heart className="h-5 w-5 mr-2"/>,
        // },
    ]

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    return (
        <nav className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="container mx-auto px-8 md:px-0 py-4">
                <div className="flex flex-wrap items-center justify-between gap-4 md:gap-8">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-3 ">
                            <Heart className="h-7 w-7 text-secondary" strokeWidth={3.5}/>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-primary">
                                ClosestCare
                            </h1>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={toggleMenu}
                            aria-label={isMenuOpen ? t("close-menu") : t("open-menu")}
                            className="p-6"
                        >
                            {isMenuOpen ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
                        </Button>
                    </div>

                    {/* Desktop navigation */}
                    <div className="hidden md:flex flex-wrap gap-4 items-center">
                        {routes.map((route) => (
                            <Link
                                key={route.path}
                                href={route.path}
                                className={cn(
                                    "flex items-center px-4 py-2 rounded-lg text-lg font-medium transition-all duration-300",
                                    pathname.endsWith(route.path) || (route.path !== "/" && pathname.includes(route.path)) || (pathname === "/en" || pathname === "/pt" || pathname === "/br") && route.path === "/"
                                        ? "text-primary dark:text-primary-foreground bg-accent font-bold"
                                        : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-secondary hover:bg-accent/50 dark:hover:bg-primary/20",
                                )}
                                aria-current={pathname === route.path ? "page" : undefined}
                            >
                                {route.icon}
                                {route.name}
                            </Link>
                        ))}
                    </div>

                    {/* Controls */}
                    <div className="hidden md:flex items-center gap-3 px-2">
                        {/*<ThemeToggle/>*/}
                        <AccessibilityControls/>
                        <LanguageSelector/>
                    </div>
                </div>
            </div>

            {/* Mobile navigation */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <div className="container mx-auto px-8 py-4">
                        <div className="space-y-2">
                            {routes.map((route) => (
                                <Link
                                    key={route.path}
                                    href={route.path}
                                    className={cn(
                                        "flex items-center px-4 py-3 rounded-lg text-lg font-medium transition-all duration-300",
                                        pathname.endsWith(route.path) || (route.path !== "/" && pathname.includes(route.path))
                                            ? "text-primary dark:text-primary-foreground bg-accent dark:bg-primary border-2 border-primary dark:border-secondary font-bold"
                                            : "text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-secondary hover:bg-accent/50 dark:hover:bg-primary/20",
                                    )}
                                    onClick={() => setIsMenuOpen(false)}
                                    aria-current={pathname === route.path ? "page" : undefined}
                                >
                                    <div className="mr-3">
                                        {route.icon}
                                    </div>
                                    {route.name}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile controls */}
                        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-4">
                            {/*<div className="flex justify-between items-center">*/}
                            {/*    <span className="text-lg font-medium text-slate-600 dark:text-slate-300">Theme</span>*/}
                            {/*    /!*<ThemeToggle/>*!/*/}
                            {/*</div>*/}
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-medium text-slate-600 dark:text-slate-300">{t("accessibility")}</span>
                                <AccessibilityControls/>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-medium text-slate-600 dark:text-slate-300">{t("language")}</span>
                                <LanguageSelector/>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
