import type { NextConfig } from 'next'
import { sanity } from 'next-sanity/live/cache-life'

const config: NextConfig = {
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
    // ADD THIS BLOCK HERE:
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