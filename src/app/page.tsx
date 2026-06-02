import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contributions from "@/components/sections/Contributions";
import Reflection from "@/components/sections/Reflection";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <About />
      <Projects />
      <Contributions />
      <Reflection />
      <Contact />
    </main>
  );
}
