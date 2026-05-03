import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Timeline from "@/components/sections/Timeline";
import Footer from "@/components/sections/Footer";
import Intro from "@/components/layout/Intro";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Intro />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Timeline />
      <Footer />
    </main>
  );
}
