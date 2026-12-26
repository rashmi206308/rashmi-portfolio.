import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About, Skills } from '@/components/AboutSkills';
import { Education, Projects, Internship } from '@/components/EducationProjectsInternship';
import { Contact, Footer } from '@/components/Contact';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Internship />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
