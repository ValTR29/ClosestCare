import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
    // A list of all locales that are supported
    locales: ['pt-PT', 'pt-BR', 'en'],

    // Used when no locale matches
    defaultLocale: 'pt-PT',

    // Store the preferred locale in a cookie
    localeDetection: true
});