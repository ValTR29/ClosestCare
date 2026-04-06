import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {getTranslations, setRequestLocale} from "next-intl/server"

import {LanguageProvider} from "@/components/language/language-provider"
import ClientLayout from "@/app/clientLayout";

export function generateStaticParams() {
    return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: { params: Promise<{ locale: string }> }) {

    const {locale} = await params;
    const t = await getTranslations({locale, namespace: 'Metadata'});

    return {
        title: t('title')
    };
}

export default async function LocaleLayout({
                                               children,
                                               params
                                           }: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {

    // Ensure that the incoming `locale` is valid
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    // Enable static rendering
    setRequestLocale(locale)

    return (
        <html lang={locale} suppressHydrationWarning>
        <body className="font-sans">
        <NextIntlClientProvider>
            <LanguageProvider locale={locale}>
                <ClientLayout>{children}</ClientLayout>
            </LanguageProvider>
        </NextIntlClientProvider>
        </body>
        </html>
    )
}
