import aboutImage from "../../assets/image/iamgeAboutSection.avif";
function About() {
    return (
        <section className="w-screen h-full px-[100px] grid grid-cols-2 gap-3 bg-gray-900">
            <div className="">
                <img src={aboutImage} alt="aboutiamge" className="ml-0 h-auto w-full max-w-[400px] border-2 border-b-olive-200 lg:scale-140" />
            </div>
            <div className="flex flex-col">
                <h2 className="text-7xl text-white">Stripped of noise. </h2>
                <h2 className="text-6xl text-purple-800">Built around violet depth.</h2>
                <p className="text-2xl text-gray-700">
                    Most performance shoes trade durability and visual quiet for loud foam walls.
                    Strata starts with a single matte last, a full-length carbon spine,
                    and abrasion-proof knit engineered to stay sharp from morning intervals through late-night transit.
                </p>
                <p className="text-2xl text-gray-700">
                    Every silhouette is finished in small numbered batches using water-repellent brushed suede,
                    waxed black laces, and high-grip dark outsoles.
                </p>
                <div className="h-1.5 w-[400px] bg-purple-950"></div>
            </div>
        </section>
    )
}
export default About;