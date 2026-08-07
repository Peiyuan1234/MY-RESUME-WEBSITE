import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";
import Directory from "./components/Directory/Directory";
import "./App.css";

function App() {
  return (
    <div>
      <Directory />

      <main>
        <Hero />

        <About />

        <Projects />

        <Skills />

        <Contact />
      </main>
    </div>
  );
}

export default App;
