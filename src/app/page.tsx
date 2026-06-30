import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Projects from "@/components/Projects";
import LightningLine from "@/components/LightningLine";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      {/* Scrollytelling Section */}
      <div className="relative">
        <ScrollyCanvas />
      </div>

      <LightningLine>
        {/* About Section */}
        <About />

        {/* Selected Work Grid */}
        <Projects />
      </LightningLine>
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-neutral-500 border-t border-neutral-800 bg-black">
        <p>&copy; {new Date().getFullYear()} Ayush. Creative Developer.</p>
      </footer>
    </main>
  );
}
