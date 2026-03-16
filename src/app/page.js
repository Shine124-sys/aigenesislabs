import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InnovationDomains from "@/components/InnovationDomains";
import InnovationPrograms from "@/components/InnovationPrograms";
import DevKits from "@/components/DevKits";
import Facilities from "@/components/Facilities";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      <InnovationDomains />
      <InnovationPrograms />
      <DevKits />
      <Facilities />
      <Footer />
    </main>
  );
}
