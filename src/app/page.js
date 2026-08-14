import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Features from '@/components/Features';
import Workout from '@/components/Workout';
import Coaches from '@/components/Coaches';

import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>

      <div>
        {/* ─ Hero ─ */}
        <section className="bg-zinc-600 py-12 md:py-30 px-4 relative overflow-hidden ">
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary-200 opacity-30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200 opacity-20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="inline-block bg-primary-100 text-primary-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              🔥Transform your body today
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Reach your peak fitness with  <br />
              <span className="text-transparent bg-clip-text bg-orange-900 from-primary-500 ">
                FlexFit
              </span>
            </h1>
            <p className="text-lg md:text-xl text-black-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              Customized workout routines, real-time activity tracking and professional guidance
              designed to help you crush your fitness goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="inline-flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-semibold px-8 py-4 rounded-xl transition text-base ">
                Start free Trial💫
              </Link>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/classes" className="inline-flex items-center justify-center border border-zinc-800  hover:bg-zinc-800 text-zinc-400 font-semibold px-8 py-4 rounded-xl transition text-base  ">
                  Explore classes🧐
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Features />
      <Workout />
      <Coaches />

      <Footer />
    </main>
  )
}


