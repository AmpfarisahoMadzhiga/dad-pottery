import { Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { allPotteryQuery } from '@/sanity/lib/queries'

// 1. This component fetches the data
async function PotteryGrid() {
    const pottery = await client.fetch(allPotteryQuery)

    if (pottery.length === 0) {
        return <p className="text-center text-gray-500 py-12">No pieces uploaded yet. Go to the Studio to add some!</p>
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pottery.map((piece: any) => (
                <Link href={`/piece/${piece.slug}`} key={piece._id} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gray-100">
                        {piece.mainImage && (
                            <Image
                                src={urlFor(piece.mainImage).url()}
                                alt={piece.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        )}
                    </div>
                    <div className="mt-4">
                        {/* ADDED COLLECTION TAG HERE */}
                        {piece.collection && (
                            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 font-semibold">
                                {piece.collection}
                            </p>
                        )}
                        <h2 className="text-xl font-semibold">{piece.title}</h2>
                        <p className="text-gray-500">{piece.glaze || piece.clayBody}</p>
                    </div>
                </Link>
            ))}
        </div>
    )
}

// 2. This is the main page that renders instantly
export default function HomePage() {
    return (
        <main className="container mx-auto px-4 py-16">
            <header className="mb-16 text-center">
                <h1 className="text-5xl font-bold tracking-tight mb-4">Nwando Pottery</h1>
                <p className="text-lg text-gray-600">Handcrafted ceramics by a seasoned craftsman.</p>
            </header>

            {/* 3. Suspense wraps the data-fetching component */}
            <Suspense fallback={<p className="text-center text-gray-500">Loading pottery...</p>}>
                <PotteryGrid />
            </Suspense>
        </main>
    )
}