import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  images: {
    // Temporary quota workaround: serve originals until the Hobby allowance
    // recovers. Remove this flag to restore the optimized configuration below.
    unoptimized: true,
    // Team portraits use a higher quality to stay sharp on retina screens.
    qualities: [75, 90],
    // Vercel Hobby includes 5,000 image transformations a month. Fewer widths
    // and a long cache reduce usage when optimization is enabled again.
    deviceSizes: [640, 1080, 1920],
    imageSizes: [96, 256],
    minimumCacheTTL: 2678400, // 31 days
    // Listing photos are served by the REBS CRM.
    remotePatterns: [
      { protocol: 'https', hostname: 'media.crmrebs.com', pathname: '/**' },
    ],
    localPatterns: [
      {
        pathname: '/images/**',
      },
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
