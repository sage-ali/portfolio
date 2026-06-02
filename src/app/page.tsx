import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <About />
      {/* more sections go here */}
    </main>
  );
}
