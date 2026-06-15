import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { Marquee } from "./components/Marquee";
import { Contact } from "./components/sections/Contact";
import { Hero } from "./components/sections/Hero";
import { Methodology } from "./components/sections/Methodology";
import { Products } from "./components/sections/Products";
import { Results } from "./components/sections/Results";
import { Team } from "./components/sections/Team";

export default function App() {
  return (
    <div className="min-h-screen bg-forest-800 text-cream">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Methodology />
        <Team />
        <Products />
        <Results />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
