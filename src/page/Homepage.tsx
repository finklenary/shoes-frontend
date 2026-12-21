import About from "../components/sections/About";
import Hero from "../components/sections/Hero";
import Product from "../components/sections/Product";
import Review from "../components/sections/Review";


function Homepage() {
    return (
        <>
            <Hero />
            <About />
            <Product />
            <Review />
        </>
    );
}
export default Homepage;