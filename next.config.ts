import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
    images: {
        domains: [
            "img.youtube.com", // ✅ Allow YouTube thumbnails
            // (you can add more domains here if needed)
        ],
    },
    // eslint: {
    //     // Warning: This allows production builds to successfully complete even if
    //     // your project has ESLint errors.
    //     ignoreDuringBuilds: true,
    // },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);