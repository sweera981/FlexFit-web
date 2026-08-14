import Link from "next/link";
export default function Footer() {
    return (
        <footer className="bg-zinc-950 text-white border-t border-zinc-900 pt-16 pb-12">
            <div className="grid grid-cols-1 md:gridcols-2 lg:grid-cols-4 gap-10 mb-12">
                {/* Brand info */}
                <div>
                    <h2 className="text-2xl font-extrabold tracking-wider text-red-500 mb-4">FLEXFIT</h2>
                    <p className="text-zinc-400 text-sm leading-relaxed">Transform your body,push your limits and achieve your ultimate fitness goals with professional guidance and modern equipment.</p>
                </div>
                {/* Quick links */}
                <div>
                    <h3 className="text-lg font-bold mb-4 text-white">Quiks Links</h3>
                    <ul className="space-y-2 text-sm text-zinc-400">
                        <li>
                            <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
                        </li>
                        <li>
                            <Link href="/classes" className="hover:text-red-500 transition-colors">Classes</Link>
                        </li>
                        <li>
                            <Link href="/trainers" className="hover:text-red-500 transition-colors">Trainers</Link>
                        </li>
                        <li>
                            <Link href="/pricing" className="hover:text-red-500 transition-colors">Pricing</Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-red-500 transition-colors">Contact</Link>
                        </li>
                    </ul>
                </div>
                {/* Working Hours */}
                <div>
                    <h3 className="text-lg font-bold mb-4 text-white">Working Hours</h3>
                    <ul className="space-y-2 text-sm text-zinc-400">
                        <li>Monday-Friday:6:00AM-10:00PM </li>
                        <li>Monday-Friday:6:00AM-10:00PM </li>
                        <li>Saturday:7:00AM-9:00PM </li>
                        <li>Sunday:8:00AM-6:00PM </li>
                    </ul>
                </div>
                {/* contact info */}
                <div>
                    <h3 className="text-lg font-bold mb-4 text-white">Stay Update</h3>
                    <p className="text-zinc-400 text-sm mb-4">Subscribe to get special offers and fitness tips.</p>
                    <div className="flex flex-col space-y-2">
                        <input type="email" placeholder="Enter your email" className="bd-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-red-500" />
                        <button className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors">Subscribe</button>
                    </div>
                </div>
            </div>
            {/* Button copyright */}
            <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500">
                <p>@{new Date().getFullYear()}FlexFit.All rights reserved.</p>
                <div className="flex space-x-6 mt-4 sm:mt-0">
                    <span className="hover:text-zinc-300 cursor-pointer">Privacy Policy</span>
                    <span className="hover:text-zinc-300 cursor-pointer">Terms of Services</span>
                </div>
            </div>
        </footer>
    )
}