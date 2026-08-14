export default function Coaches() {
    const coachesList = [
        {
            name: "John Doe",
            specialty: "Strength & Conditioning",
            experience: "5+ Years Experience",
            description: "Expert in heavy lifting and bodybuilding techniques to maximize muscle growth.",
            image: "/Screenshot_14-8-2026_11452_www.bing.com.jpeg"
        },
        {
            name: "Sarah Smith",
            specialty: "Yoga & Mobility",
            experience: "7+ Years Experience",
            description: "Focuses on flexibility, core stability, and mental wellness through yoga.",
            image: "/Screenshot_14-8-2026_115244_www.bing.com.jpeg"
        },
        {
            name: "Mike Johnson",
            specialty: "HIIT & Fat Loss",
            experience: "4+ Years Experience",
            description: "Specializes in high-intensity workouts designed for rapid weight loss and stamina.",
            image: "/Screenshot_14-8-2026_12732_www.bing.com.jpeg"
        },
    ];

    return (
        <section className="py-20 bg-gray-300 text-white w-full">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <span className="text-red-500 font-semibold tracking-wider uppercase text-sm">Expert Guidance</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-black">Meet Our Professional Trainers</h2>
                    <p className="text-gray-800 mt-2 text-lg">Train with certified experts dedicated to transforming your physique</p>
                </div>

                {/* Trainers Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {coachesList.map((coache, index) => (
                        <div
                            key={index}
                            className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 transition-all duration-300 hover:-translate-y-2 hover:border-gray-500 hover:shadow-2xl hover:shadow-gray-900 group">
                            {/* coache image */}
                            <img
                                src={coache.image}
                                alt={coache.name}
                                className="w-20 4-20 rounded-full mx-auto mb-6 object-cover border-2 border-orange-500 shadow-md" />


                            <h3 className="text-xl font-bold text-center text-white mb-1">{coache.name}</h3>
                            <p className="text-red-500 text-sm text-center font-medium mb-3">{coache.specialty}</p>
                            <span className="block text-center text-xs text-zinc-500 mb-4">{coache.experience}</span>
                            <p className="text-gray-400 text-sm text-center leading-relaxed">{coache.description}</p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}
//  <div className="w-20 h-20 bg-zinc-800 rounded-full mx-auto mb-6 flex items-center justify-center text-2xl font-bold text-red-500 border border-zinc-700">
//                                 {coache.name.charAt(0)}
//                             </div>