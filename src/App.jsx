import Destacados from "./components/Destacados"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"

export default function App(){
    return(
        <>
            <Navbar/>
            <main>
                <Hero/>
                <Destacados/>
            </main>
            <Footer/>
        </>
    )
}