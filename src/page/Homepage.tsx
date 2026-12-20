import About from "../components/sections/About";
import Hero from "../components/sections/Hero";
import Navbar from "../components/sections/Navbar";


function Homepage(){
    return (
        <>
            <header>
                <Navbar />
            </header>
            <main>
                <Hero />
                <About />

            </main>
            <footer>
                
            </footer>
        </>
    );
}
export default Homepage;