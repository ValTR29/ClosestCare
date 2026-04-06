"use client"

import {useEffect} from "react"
import Link from "next/link"
import {useRouter} from "next/navigation"
import {ArrowLeft, type LucideIcon} from "lucide-react"

import {Button} from "@/components/ui/button"
import {cn} from "@/lib/utils"

type ButtonProps = React.ComponentProps<typeof Button>

type BackButtonPreset = "default" | "minimal" | "primary"

interface BackButtonProps extends Omit<ButtonProps, "asChild"> {
    href?: string
    label?: string
    icon?: LucideIcon
    scroll?: boolean
    hideIcon?: boolean
    preset?: BackButtonPreset
    enableEscapeKey?: boolean
}

const DEFAULT_LABEL = "Go Back"

const presetStyles: Record<BackButtonPreset, { className?: string; variant?: ButtonProps["variant"] }> = {
    default: {
        variant: "outline"
    },
    minimal: {
        className: "border-transparent bg-transparent text-slate-600 shadow-none hover:bg-slate-100 hover:text-slate-900",
        variant: "ghost"
    },
    primary: {
        className: "border-transparent bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary/50",
        variant: "default"
    }
}

export function BackButton({
                               href,
                               label,
                               icon: Icon = ArrowLeft,
                               scroll,
                               hideIcon = false,
                               className,
                               children,
                               onClick,
                               variant = "outline",
                               size = "default",
                               preset,
                               enableEscapeKey = false,
                               ...props
                           }: BackButtonProps) {
    const router = useRouter()
    const {["aria-label"]: ariaLabelProp, ...restProps} = props as typeof props & { "aria-label"?: string }
    const textContent = typeof children === "string" ? children : label ?? DEFAULT_LABEL
    const ariaLabel = ariaLabelProp ?? textContent

    useEffect(() => {
        if (!enableEscapeKey) {
            return
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") {
                return
            }

            event.preventDefault()

            if (href) {
                router.push(href)
                return
            }

            router.back()
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [enableEscapeKey, href, router])

    const presetConfig = preset ? presetStyles[preset] : null
    const effectiveVariant = presetConfig?.variant ?? variant

    const content = (
        <>
            {!hideIcon && <Icon aria-hidden="true" className="h-4 w-4 flex-shrink-0"/>}
            <span className="truncate">{children ?? textContent}</span>
        </>
    )

    const baseClassName =
        "gap-2 rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition hover:bg-white hover:text-slate-900 focus-visible:ring-slate-400/50 w-fit"

    const sharedClassName = cn(baseClassName, presetConfig?.className, className)

    if (href) {
        return (
            <Button
                asChild
                variant={effectiveVariant}
                size={size}
                className={sharedClassName}
                {...restProps}
            >
                <Link href={href} scroll={scroll} aria-label={ariaLabel}>
                    {content}
                </Link>
            </Button>
        )
    }

    return (
        <Button
            type="button"
            variant={effectiveVariant}
            size={size}
            className={sharedClassName}
            onClick={onClick ?? (() => router.back())}
            aria-label={ariaLabel}
            {...restProps}
        >
            {content}
        </Button>
    )
}
