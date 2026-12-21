import aboutImage from "../../assets/image/iamgeAboutSection.avif";

function About() {
    return (
        <section id="about" className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-16 bg-gray-900 px-6 md:px-12 lg:px-[100px] py-20">
            <img src={aboutImage} alt="Customer choosing shoes" className="w-full max-w-[600px] h-auto border-2 border-gray-700" />
            <div className="flex flex-col gap-4">
                <h2 className="text-4xl lg:text-6xl text-white">Stripped of noise.</h2>
                <h2 className="text-3xl lg:text-5xl text-purple-500">Built around violet depth.</h2>
                <p className="text-xl text-gray-400">
                    Most performance shoes trade durability and visual quiet for loud foam walls.
                    Strata starts with a single matte last, a full-length carbon spine,
                    and abrasion-proof knit engineered to stay sharp from morning intervals through late-night transit.
                </p>
                <p className="text-xl text-gray-400">
                    Every silhouette is finished in small numbered batches using water-repellent brushed suede,
                    waxed black laces, and high-grip dark outsoles.
                </p>
                <div className="h-1.5 w-full max-w-[400px] bg-purple-950" />
            </div>
        </section>
    );
}

export default About;