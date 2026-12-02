import { Suspense } from 'react'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { potteryPieceQuery } from '@/sanity/lib/queries'

// 1. The component now receives the params promise and awaits it internally
async function PieceDetails({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const piece = await client.fetch(potteryPieceQuery, { slug })

    if (!piece) {
        return <div className="p-16 text-center text-xl">Piece not found</div>
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gray-100">
                    <Image
                        src={urlFor(piece.mainImage).url()}
                        alt={piece.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                {piece.gallery && piece.gallery.map((img: any, i: number) => (
                    <div key={i} className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gray-100">
                        <Image src={urlFor(img).url()} alt={`${piece.title} view ${i + 1}`} fill className="object-cover" />
                    </div>
                ))}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-start pt-8">
                <h1 className="text-5xl font-bold mb-4">{piece.title}</h1>
                <p className="text-gray-500 mb-8 uppercase tracking-widest text-sm font-semibold">
                    {piece.status === 'available' ? 'Available for purchase' : piece.status}
                </p>

                <div className="prose prose-lg text-gray-700 mb-10">
                    <p>{piece.description}</p>
                </div>

                <dl className="grid grid-cols-2 gap-y-6 border-t border-gray-200 py-8 mb-10 text-sm">
                    {piece.clayBody && <><dt className="font-semibold text-gray-900">Clay</dt><dd className="text-gray-600">{piece.clayBody}</dd></>}
                    {piece.glaze && <><dt className="font-semibold text-gray-900">Glaze</dt><dd className="text-gray-600">{piece.glaze}</dd></>}
                    {piece.dimensions && <><dt className="font-semibold text-gray-900">Dimensions</dt><dd className="text-gray-600">{piece.dimensions}</dd></>}
                </dl>

                <a
                    href={`mailto:madzhigaf@gmail.com?subject=Inquiry about ${piece.title}`}
                    className="inline-block bg-black text-white text-center px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition w-full md:w-auto"
                >
                    Inquire About This Piece
                </a>
            </div>
        </div>
    )
}

// 2. The page just passes the params promise down; it doesn't await it here
export default function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
    return (
        <main className="container mx-auto px-4 py-16 max-w-6xl">
            <Suspense fallback={<div className="p-16 text-center text-gray-500">Loading piece...</div>}>
                <PieceDetails params={params} />
            </Suspense>
        </main>
    )
}