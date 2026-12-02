import '../globals.css'
import { Analytics } from '@vercel/analytics/next'

export const metadata = {
    title: "NWANDO POTTERY",
    description: 'Handcrafted ceramics.',
}

export default function WebsiteLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex flex-col bg-white text-black font-sans">
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
                <div className="container mx-auto px-4 py-5 flex justify-between items-center">
                    <a href="/" className="text-2xl font-bold tracking-tighter hover:opacity-70 transition-opacity">
                        NWANDO POTTERY
                    </a>
                </div>
            </header>

            <main className="grow">
                {children}
            </main>

            <footer className="border-t border-gray-200 py-12 text-center text-gray-500 text-sm">
                <p>© 2026 NWANDO POTTERY. All rights reserved.</p>
            </footer>

            <Analytics />

        </div>
    )
}