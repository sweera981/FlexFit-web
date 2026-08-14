export default function Features() {
    return (
        <section className="py-10 bg-gray-100 text-white w-full">
            <div className="max-w-6xl mx-auto px-4">
                {/*heading*/}
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-bold text-orange-900">Why Join US</h2>
                    <p className="text-gray-700 mt-7">The best place to start your fitness journey.</p>
                </div>
                {/*3 cards*/}
                <div className=" grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-zinc-900 p-10 rounded-xl border border-zinc-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900">
                        <h3 className="text-xl font-bold mb-2">Expert Trainers</h3>
                        <p className="text-gray-400 text-sm">Professional trainers to provide you with proper guidance.</p>
                    </div>
                    <div className="bg-zinc-900 p-10 rounded-xl border border-zinc-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900">
                        <h3 className="text-xl font-bold mb-2">Modern Equipment</h3>
                        <p className="text-gray-400 text-sm">Latest weight and cardio machines available.</p>
                    </div>
                    <div className="bg-zinc-900 p-10 rounded-xl border border-zinc-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900">
                        <h3 className="text-xl font-bold mb-2">Flexible Timings</h3>
                        <p className="text-gray-400 text-sm">Work out at your own convenience from morning till night.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}