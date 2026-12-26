import aboutPhoto from "../assets/Quido_Huba_posing.jpg";

const stats = [
    { value: "8", label: "Years in IT" },
    { value: "4", label: "Countries lived in" },
    { value: "3", label: "Companies worked at" },
];

function About() {
    return (
        <section id="about" className="max-w-7xl mx-auto px-10 py-24">
            <div className="flex flex-col md:flex-row-reverse gap-12">

                <div className="w-full flex flex-col gap-4">
                    <h2 className="mb-2 font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-heading">
                        Who am <span className="text-ghost">I?</span>
                    </h2>
                    <p className="leading-relaxed text-muted">
                        I grew up in Slovakia and didn't take the straight road into software. Before IT, I worked in warehouses and installed wooden playgrounds, and at Maquita, a Slovak playground company, I ended up looking after their websites and Linux server too. That's where I realised I didn't just want to keep things running, I wanted to build them.
                    </p>
                    <p className="leading-relaxed text-muted">
                        I studied IT at Brno University of Technology, where my bachelor's thesis was a radar altimeter, and in 2024 I moved to Denmark for an MSc in Software Engineering at SDU. My master's thesis was about estimating blood flow during CPR from sensor data. Along the way I worked as a developer at Alfa IT and Folkaet, building systems that real people use every day.
                    </p>
                    <p className="leading-relaxed text-muted">
                        Outside of code, I'm usually learning something: Danish and German, books about history, economics or sci-fi, or a strategy game that takes far too many hours. I also love logic puzzles, ice hockey and F1.
                    </p>

                    <dl className="mt-4 grid grid-cols-3 gap-6 border-t border-line pt-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-col gap-1">
                                <dt className="order-2 font-mono text-sm text-muted">{stat.label}</dt>
                                <dd className="font-display text-4xl font-black text-accent">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="w-full flex flex-col gap-3">
                    <p className="font-mono text-base text-accent">Wait a minute, who are you?</p>
                    <div className="relative w-2/3 flex-1 min-h-80 rounded-2xl">
                        <img
                            src={aboutPhoto}
                            alt="Quido Huba"
                            className="absolute inset-0 h-full w-full rounded-2xl object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About
