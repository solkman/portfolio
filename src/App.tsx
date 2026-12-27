import Nav from './components/Nav'
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Path from "./components/Path.tsx";
import Projects from "./components/Projects.tsx";
import Contact from "./components/Contact.tsx";

function App() {
    return (
        <>
            <Nav />
            <Hero/>
            <About/>
            <Path/>
            <Projects/>
            <Contact/>

        </>
    )
}

export default App