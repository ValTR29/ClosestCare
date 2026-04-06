"use client"

import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { useTranslations } from "next-intl"

interface BreadcrumbItem {
    label: string
    href?: string
    current?: boolean
}

interface BreadcrumbProps {
    items: BreadcrumbItem[]
    className?: string
}

export function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
    const t = useTranslations("Navigation")

    return (
        <nav
            className={`flex items-center space-x-2 text-sm font-medium ${className}`}
            aria-label="Breadcrumb"
            role="navigation"
        >
            <Link
                href="/"
                className="flex items-center text-primary hover:text-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded px-2 py-1"
                aria-label={t("home")}
            >
                <Home className="h-4 w-4" />
                <span className="sr-only">{t("home")}</span>
            </Link>

            {items.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                    <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />

                    {item.current || !item.href ? (
                        <span
                            className="text-gray-900 font-semibold select-text"
                            aria-current="page"
                        >
                            {item.label}
                        </span>
                    ) : (
                        <Link
                            href={item.href}
                            className="text-primary hover:text-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded px-2 py-1 select-text"
                        >
                            {item.label}
                        </Link>
                    )}
                </div>
            ))}
        </nav>
    )
}