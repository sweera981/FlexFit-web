import { Span } from 'next/dist/trace';
import Link from 'next/link';

export default function Navbar() {
    return (
        <header className="bg-zinc-950/90 backdrop-blur-md text-white sticky top-0 z-50 border-b border-zinc-800/80 shadow-2xl">
            <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
                <div className="flex item-centre justify-between h-15">
                    {/* Logo  */}
                    <Link href="/" className='flex items-center gap-3 group '>
                        <span className='text-2xl font-black tracking-wider text-white'>FLEX<span className='text-orange-700'>FIT🏋️‍♀️</span>
                        </span>
                    </Link>
                    {/* Navigation Links */}
                    <nav className="hidden md:flex item-center space-x-1 bg-zinc-900/60 border border-zinc-800/60 px-3 py-1.5 rounded-2xl">
                        <Link
                            href="/"
                            className="px-4 py-2 rounded-xl text-sm font-medium  text-zinc-300 hover:bg-zinc-800/80  hover:text-orange-400 transition"
                        >
                            Home
                        </Link>
                        <Link
                            href="/classes"
                            className="px-4 py-2 rounded-xl text-sm font-medium  text-zinc-300 hover:bg-zinc-800  hover:text-orange-400 transition"
                        >
                            Classes
                        </Link>
                        <Link
                            href="/trainers"
                            className="px-4 py-2 rounded-xl text-sm font-medium  text-zinc-300 hover:bg-zinc-800  hover:text-orange-400 transition"
                        >
                            Trainers
                        </Link>
                        <Link
                            href="/pricing"
                            className="px-4 py-2 rounded-xl text-sm font-medium  text-zinc-300 hover:bg-zinc-800  hover:text-orange-400 transition"
                        >
                            Pricing
                        </Link>
                        <Link
                            href="/contact"
                            className="px-4 py-2 rounded-xl text-sm font-medium  text-zinc-300 hover:bg-zinc-800  hover:text-orange-400 transition"
                        >
                            Contact
                        </Link>
                    </nav>
                    <div className='hidden md:flex items-center space-x-4'>
                        <Link
                            href="/signup"
                            className='inline-flex items-center gap-2 bg-gradient-to-r from-orange-700 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-orange-700/25 transition duration-300'>
                            Join Now
                        </Link>
                    </div>
                </div>
            </div>
        </header >
    )
}
