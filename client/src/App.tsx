import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import '@fontsource/tangerine/700.css';
import About from './components/About';
import Achievements from './components/Achievements';
import Connect from './components/Contact';
import Education from './components/Education';
import CursorGlow from './components/Cursorglow';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Projects from './components/Projects';

export default function App() {
  return (
          <main className="min-h-screen overflow-x-hidden font-sans bg-cream text-ink transition-colors duration-300 dark:bg-night dark:text-mist">
      <CursorGlow />
      <Navbar />
      <Hero />

      <About />

      <Projects />

      <Education />

      <Achievements />

      <Connect />
      <Footer />
    </main>
  );
}