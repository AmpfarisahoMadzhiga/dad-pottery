import type { NextConfig } from 'next'
import { sanity } from 'next-sanity/live/cache-life'

const config: NextConfig = {
    typescript: {
        ignoreBuildErrors: true, // <--- THE NUCLEAR OPTION
    },
    cacheComponents: true,
    partialPrefetching: true,
    cacheLife: { default: sanity },
    reactCompiler: true,
    experimental: {
        turbopackRustReactCompiler: true,
        exposeTestingApiInProductionBuild: process.env.EXPOSE_TESTING_API === '1',
        lightningCssFeatures: {
            exclude: ['light-dark'],
        },
    },
    logging: {
        fetches: {
            fullUrl: true,
        },
    },
    env: {
        SC_DISABLE_SPEEDY: 'false',
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'cdn.sanity.io',
            },
        ],
    },
}

export default config