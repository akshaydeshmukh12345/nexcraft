// Home page: composition of the marketing sections.
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Services from "../components/home/Services";
import Work from "../components/home/Work";

export default function HomePage() {
  return (
    <main className="home-page">
      <Hero />
      <About />
      <Services />
      <Work />
    </main>
  );
}
