import mdx from '@next/mdx';
import createNextIntlPlugin from 'next-intl/plugin';

const withMDX = mdx({
    extension: /\.mdx?$/,
    options: { },
});

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
    pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
    eslint: {
        ignoreDuringBuilds: true,
    },
};

// Keep development output separate from production builds and previews.
export default (phase) => withNextIntl(withMDX({
    ...nextConfig,
    distDir: phase === 'phase-development-server' ? '.next-dev' : '.next',
}));