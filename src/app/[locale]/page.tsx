"use client"

import Link from "next/link"
import {Activity, ArrowRight, Brain, Heart, Sparkles} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Card, CardContent} from "@/components/ui/card"
import {useTranslations} from "next-intl"
import {ReactNode} from "react";
import Image from "next/image";

export default function HomePage() {

    const t = useTranslations("home")

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative py-24 md:py-28 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-300 to-blue-800"></div>
                </div>

                <div className="container mx-auto px-8 text-center relative">
                    <div className="max-w-6xl mx-auto">
                        {/* Hero Badge */}
                        <div
                            className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-full text-lg font-semibold mb-4">
                            <Sparkles className="h-5 w-5"/>
                            {t("welcome")}
                        </div>

                        <h1 className="text-7xl md:text-8xl font-black text-primary leading-tight tracking-tight mb-16">
                            {t("heroTitle")},<br/>
                            <span className="text-secondary">{t("heroSubtitle")}</span>
                        </h1>

                        {/* Hero Image */}
                        <div className="max-w-4xl mx-auto mb-16">
                            <div
                                className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                                <Image
                                    src="/elderly.jpg"
                                    alt="Active seniors enjoying various activities"
                                    width={800}
                                    height={500}
                                    className="w-full h-auto object-cover"
                                    priority
                                />
                                <div
                                    className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-32 md:py-40 bg-gray-800 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-3" style={{
                        backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px)`,
                        backgroundSize: '50px 50px'
                    }}></div>
                </div>

                <div className="container mx-auto px-8 relative">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
                            {t("whyChooseTitle")} <span className="text-secondary">ClosestCare?</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-background max-w-4xl mx-auto leading-relaxed font-medium">
                            {t("why-active.description")}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        <BenefitCard
                            title={t("why-active.physical-health.title")}
                            description={t("why-active.physical-health.description")}
                            icon={<Activity className="h-8 w-8"/>}
                        />
                        <BenefitCard
                            title={t("why-active.mental-wellbeing.title")}
                            description={t("why-active.mental-wellbeing.description")}
                            icon={<Heart className="h-8 w-8"/>}
                        />
                        <BenefitCard
                            title={t("why-active.cognitive-function.title")}
                            description={t("why-active.cognitive-function.description")}
                            icon={<Brain className="h-8 w-8"/>}
                        />
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-24 md:py-40 bg-gradient-to-br from-blue-50 to-white relative">
                <div className="container mx-auto px-8 text-center">
                    <div className="max-w-5xl mx-auto">
                        <div className="p-12 md:p-20">
                            <h2 className="text-5xl md:text-7xl font-black text-primary mb-8 tracking-tight">
                                {t("readyToStart")}
                            </h2>
                            <p className="text-xl md:text-2xl text-primary max-w-3xl mx-auto mb-16 leading-relaxed font-bold">
                                {t("get-started.description")}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                                <Button size="lg"
                                        className="bg-gradient-to-r bg-primary hover:bg-primary text-white text-xl py-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                                        asChild>
                                    <Link href="/physical" className="flex items-center gap-4">
                                        <Activity className="h-12 w-12 ml-2"/>
                                        {t("physical.title")}
                                        <ArrowRight className="h-6 w-6"/>
                                    </Link>
                                </Button>
                                <Button size="lg"
                                        className="bg-white border-2 border-primary text-primary hover:bg-white text-xl py-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                                        asChild>
                                    <Link href="/cognitive" className="flex items-center gap-4">
                                        <Brain className="h-6 w-6 ml-2"/>
                                        {t("cognitive.title")}
                                        <ArrowRight className="h-6 w-6"/>
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

function BenefitCard({title, description, icon}: {
    title: string;
    description: string;
    icon: ReactNode
}) {
    const t = useTranslations("home")

    return (
        <div className="group relative">
            <Card
                className="p-0 relative bg-white border-0 shadow-2xl hover:shadow-4xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 h-full overflow-hidden">

                <CardContent className="p-0 relative">
                    {/* Enhanced Image Section */}
                    <div className="relative h-56 overflow-hidden bg-accent">
                        {/* Animated pattern background */}
                        <div
                            className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                            <div className="absolute inset-0" style={{
                                backgroundImage: `radial-gradient(circle at 30% 40%, white 2px, transparent 2px)`,
                                backgroundSize: '30px 30px'
                            }}></div>
                        </div>

                        {/* Floating Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative">
                                <div
                                    className="h-20 w-20 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-xl transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6">
                                    <div className="text-2xl">
                                        {icon}
                                    </div>
                                </div>
                                {/* Icon glow effect */}
                                <div
                                    className="absolute inset-0 bg-blue-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-all duration-300"></div>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 relative">
                        {/* Status Badge */}
                        <div
                            className="inline-block px-3 py-1 bg-accent text-primary rounded-full text-xs font-semibold mb-4 transition-colors duration-300">
                            {t("evidenceBased")}
                        </div>

                        <h3 className="text-3xl font-black text-primary mb-4 duration-300 tracking-tight leading-tight">
                            {title}
                        </h3>

                        {/* Decorative line */}
                        <div
                            className="h-1 w-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mb-6 group-hover:w-20 transition-all duration-300"></div>

                        <p className="text-lg text-primary leading-relaxed font-medium transition-colors duration-300">
                            {description}
                        </p>

                        {/* Learn more indicator */}
                        {/*<div className="mt-6 flex items-center text-primary group-hover:text-secondary transition-colors duration-300">*/}
                        {/*    <span className="text-sm font-semibold">Learn more</span>*/}
                        {/*    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />*/}
                        {/*</div>*/}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
