'use client'

import '@sanity/ui/styles.css'
import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash'

import { apiVersion, dataset, projectId, studioUrl } from '@/sanity/lib/api'
import * as resolve from '@/sanity/plugins/resolve'
import potteryPiece from '@/sanity/schemas/documents/potteryPiece'

export default defineConfig({
    basePath: studioUrl,
    projectId: projectId || '',
    dataset: dataset || '',
    title: 'Dad Pottery',
    schema: {
        types: [potteryPiece], // Only load our pottery piece
    },
    plugins: [
        presentationTool({
            resolve,
            previewUrl: { previewMode: { enable: '/api/draft-mode/enable' } },
        }),
        structureTool(),
        unsplashImageAsset(),
        visionTool({ defaultApiVersion: apiVersion }),
    ],
})