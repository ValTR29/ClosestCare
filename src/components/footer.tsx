"use client"

import type React from "react"
import {Activity, ArrowRight, Brain, Facebook, Heart, Instagram, Mail, Sparkles} from "lucide-react"
import {useTranslations} from "next-intl"

export function Footer() {

    const t = useTranslations("Footer")
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px)`,
                    backgroundSize: '50px 50px'
                }}></div>
            </div>

            <div className="container mx-auto px-8 pb-16 pt-20 relative">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <div className="mb-8">
                            <div className="flex items-center mb-6">
                                {/*<div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mr-4 shadow-lg">*/}
                                {/*    <span className="text-white font-black text-xl">CC</span>*/}
                                {/*</div>*/}
                                <Heart className="h-8 w-8 text-secondary mr-3" strokeWidth={3}/>
                                <h2 className="text-3xl font-black text-white">ClosestCare</h2>
                            </div>
                            <p className="text-xl text-secondary mb-8 leading-relaxed font-medium max-w-2xl">
                                {t("description")}
                            </p>

                            {/* Key Features */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                <FeatureHighlight icon={<Activity className="h-5 w-5"/>} text={t("features.physical")}/>
                                <FeatureHighlight icon={<Brain className="h-5 w-5"/>} text={t("features.cognitive")}/>
                                <FeatureHighlight icon={<Heart className="h-5 w-5"/>} text={t("features.mental")}/>
                            </div>

                            {/* Social Links */}
                            <div className="flex space-x-4">
                                <SocialLink href="https://www.facebook.com/proj.geometrix"
                                            icon={<Facebook className="h-5 w-5"/>} label="Facebook"/>
                                <SocialLink href="https://twitter.com/geometrixua"
                                            icon={<Instagram className="h-5 w-5"/>} label="Instagram"/>
                            </div>
                        </div>
                    </div>

                    <div></div>
                    {/* Team Section */}
                    <div className="col-span-2">
                        <div
                            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 h-full">
                            <div className="flex items-center mb-8">
                                <Sparkles className="h-6 w-6 text-secondary mr-3"/>
                                <h3 className="text-2xl font-black text-white">{t("team.title")}</h3>
                            </div>
                            <ul className="space-y-6">
                                <TeamMember
                                    name="Ana Breda"
                                    role={t("team.roles.ana")}
                                    email="ambreda@ua.pt"
                                />
                                <TeamMember
                                    name="Rui Duarte"
                                    role={t("team.roles.rui")}
                                    email="rduarte@ua.pt"
                                />
                                <TeamMember
                                    name="Daniela Dias"
                                    role={t("team.roles.daniela")}
                                    email="ddias@ua.pt"
                                />
                            </ul>
                        </div>
                    </div>

                    {/* Contact Section */}
                    {/*<div>*/}
                    {/*    <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300 h-full">*/}
                    {/*        <div className="flex items-center mb-8">*/}
                    {/*            <Mail className="h-6 w-6 text-secondary mr-3" />*/}
                    {/*            <h3 className="text-2xl font-black text-white">{t("contact.title")}</h3>*/}
                    {/*        </div>*/}
                    {/*        <div className="space-y-6">*/}
                    {/*            <div className="flex items-start">*/}
                    {/*                <div className="h-12 w-12 bg-secondary/20 rounded-2xl flex items-center justify-center mr-4 mt-1 shadow-lg">*/}
                    {/*                    <Mail className="h-6 w-6 text-secondary"/>*/}
                    {/*                </div>*/}
                    {/*                <div>*/}
                    {/*                    <p className="text-lg font-bold text-white mb-3">{t("contact.emailLabel")}</p>*/}
                    {/*                    <a href="mailto:dmat-geometrix@ua.pt"*/}
                    {/*                       className="text-secondary hover:text-secondary transition-colors text-lg font-medium block mb-2">*/}
                    {/*                        dmat-geometrix@ua.pt*/}
                    {/*                    </a>*/}
                    {/*                    <p className="text-secondary text-sm">We'll respond within 24 hours</p>*/}
                    {/*                </div>*/}
                    {/*            </div>*/}
                    {/*        </div>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>

                {/* Bottom Section */}
                <div className="mt-20 pt-12 border-t border-white/10">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
                        {/* Navigation Links */}
                        {/*<div className="flex flex-wrap justify-center lg:justify-start gap-8">*/}
                        {/*    <FooterLink href="/about">{t("about")}</FooterLink>*/}
                        {/*    <FooterLink href="/privacy">{t("privacy")}</FooterLink>*/}
                        {/*    <FooterLink href="/terms">{t("terms")}</FooterLink>*/}
                        {/*    <FooterLink href="/accessibility">{t("accessibility")}</FooterLink>*/}
                        {/*    <FooterLink href="/faq">{t("faq")}</FooterLink>*/}
                        {/*</div>*/}
                        <div></div>

                        {/* Copyright */}
                        <div className="text-center lg:text-right">
                            <p className="text-secondary font-bold">
                                © {currentYear} ClosestCare. {t("rights")}
                            </p>
                            <p className="text-secondary mt-2 font-medium">
                                Made with <Heart className="h-5 w-5 inline text-red-400 mx-1"/> {t("tagline")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

function FeatureHighlight({icon, text}: { icon: React.ReactNode; text: string }) {
    return (
        <div
            className="flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-2xl px-5 py-4 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <div className="text-secondary group-hover:text-secondary transition-colors">
                {icon}
            </div>
            <span className="text-white text-sm font-bold">{text}</span>
        </div>
    )
}

function SocialLink({href, icon, label}: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-14 w-14 bg-white/5 hover:bg-white/15 text-secondary hover:text-white rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 backdrop-blur-sm border border-white/10 hover:border-white/30 shadow-lg hover:shadow-xl"
            aria-label={label}
        >
            <div className="group-hover:rotate-12 transition-transform duration-300">
                {icon}
            </div>
        </a>
    )
}

function TeamMember({name, role, email}: { name: string; role: string; email: string }) {
    return (
        <li className="group">
            <div className="flex items-start space-x-4">
                {/*<div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-all duration-300">*/}
                {/*    <span className="text-white font-black text-sm">{name.split(' ').map(n => n[0]).join('')}</span>*/}
                {/*</div>*/}
                <div className="flex-1">
                    <p className="text-xl font-black text-white transition-colors">{name}</p>
                    <p className="text-secondary text-sm font-bold mb-3">{role}</p>
                    <a href={`mailto:${email}`}
                       className="text-secondary hover:text-secondary transition-colors text-sm font-medium inline-flex items-center gap-2 group/email">
                        <Mail className="h-4 w-4"/>
                        {email}
                        <ArrowRight className="h-3 w-3 group-hover/email:translate-x-1 transition-transform"/>
                    </a>
                </div>
            </div>
        </li>
    )
}

// function FooterLink({href, children}: { href: string; children: React.ReactNode }) {
//     return (
//         <Link href={href}
//               className="text-secondary hover:text-white text-lg font-bold transition-colors duration-300 relative group">
//             {children}
//             <span
//                 className="absolute bottom-0 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-300 rounded-full"></span>
//         </Link>
//     )
// }
