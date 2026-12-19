import Navbar from "./Navbar";
import shoesHero from "../../assets/image/shoesRemoveBG.png";

function Hero() {
    return (
        <section className="relative flex min-h-screen w-full flex-col bg-gray-900 px-6 md:px-12 lg:px-24">
            <Navbar />

            <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-2">
                {/* left side: text */}
                <div>
                    <p className="text-sm font-medium uppercase tracking-widest text-purple-400">
                        Max Black Series / Violet Drop
                    </p>

                    <h1 className="mt-5 font-display text-5xl font-extrabold leading-none text-white md:text-7xl">
                        Shadow leather.
                        <span className="block text-violet-400">Violet pulse.</span>
                    </h1>

                    <p className="mt-5 max-w-md text-lg text-gray-400">
                        Rich brushed violet suede framed by matte black wing cages, slate eyelets,
                        and a visible heel Air unit finished with subtle gold tongue and heel hits.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-5">
                        <button
                            type="button"
                            className="h-12 w-48 cursor-pointer rounded-sm bg-purple-700 text-white transition hover:bg-purple-600"
                        >
                            Shop collection
                        </button>
                        <button
                            type="button"
                            className="h-12 w-48 cursor-pointer rounded-sm border border-white/30 text-white transition hover:bg-white/10"
                        >
                            View details
                        </button>
                    </div>
                </div>

                {/* right side: image */}
                <div>
                    <img
                        src={shoesHero}
                        alt="Violet suede sneaker"
                        className="ml-0 h-auto w-full max-w-[1600px] lg:scale-140"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;