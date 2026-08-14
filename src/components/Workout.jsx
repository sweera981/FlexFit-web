export default function Workout() {
    const WorkoutTypes = [
        {
            image: "🏋️",
            title: "Weightlifting",
            desc: "Build raw strength and muscle with mass with our heavy-duty,dumbbells and racks.",
            color: "text-blue-500 bg-blue-50",
        },
        {
            image: "🏃🏻",
            title: "Cardio Training",
            desc: "Burn calcories and boost your endurance with state-of-the-art treadmills and bikes.",
            color: "text-primary-500 bg-primary-50",
        },
        {
            image: "🔥",
            title: "HIIT & CrossFit",
            desc: "Push your limit with high-intensity interval training designed for rapid fat loss.",
            color: "text-yellow-500 bg-yellow-50",
        },
        {
            image: "🧘🏻",
            title: "Yoga & Flexibility",
            desc: "Recover ,stretch and improve core stability with our peacful yoga and mobility sessions.",
            color: "text-yellow-500 bg-yellow-50",
        },
    ];
    return (
        <section className="py-20 px-4 h-150 bg-gray-300 text-white w-full">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-orange-900">Our Programms</h2>
                    <p className="text-gray-700 mt-7">Choose a program that fits your personal fitness objectives</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                    {WorkoutTypes.map((item, index) => (
                        <div
                            key={index}
                            className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 transition-all duration-300 hover:-translate-y-2 hover-gray-500 hover:shadow-2xl hover:shadow-gray-900 group">
                            <div className="text-4xl mb-6 bg-zinc-800 w-16 h-16 rounded-xl flex items-center group-hover:bg-gray-500/20 transition-colors" >
                                {item.image}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );

}