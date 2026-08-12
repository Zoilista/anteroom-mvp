import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FounderNote from "@/components/FounderNote";
import FeatureCards from "@/components/FeatureCards";
import Differentiation from "@/components/Differentiation";
import WaitlistCTA from "@/components/WaitlistCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <FounderNote />
        <FeatureCards />
        <Differentiation />
        {/* Divider */}
        <hr
          style={{
            border: "none",
            borderTop: "1px solid var(--color-warm-gray-light)",
            maxWidth: "1080px",
            margin: "0 auto",
            padding: "0 28px",
          }}
        />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  );
}
