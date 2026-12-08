import { defineField, defineType } from 'sanity'

const potteryPiece = defineType({
    name: 'potteryPiece',
    title: 'Pottery Piece',

    type: 'document',
    fields: [
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'title',
            title: 'Piece Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'mainImage',
            title: 'Main Photo',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'gallery',
            title: 'Extra Photos',
            type: 'array',
            of: [{ type: 'image', options: { hotspot: true } }],
        }),
        defineField({
            name: 'clayBody',
            title: 'Clay Type',
            type: 'string',
            description: 'e.g., Stoneware, Porcelain, Terracotta',
        }),
        defineField({
            name: 'glaze',
            title: 'Glaze Description',
            type: 'string',
        }),
        defineField({
            name: 'dimensions',
            title: 'Dimensions',
            type: 'string',
            description: 'e.g., 20cm height x 15cm width',
        }),
        defineField({
            name: 'collection',
            title: 'Collection Name',
            type: 'string',
            description: 'e.g., The Coil Series, Earth & Fire, Kitchenware',
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            options: {
                list: [
                    { title: 'Available', value: 'available' },
                    { title: 'Sold', value: 'sold' },
                    { title: 'Commissioned', value: 'commissioned' },
                ],
                layout: 'radio',
            },
            initialValue: 'available',
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            description: 'A short story or details about this piece.',
        }),
    ],
})

export default potteryPiece