import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import CampusPreview from "../components/home/CampusPreview";
import Statistics from "../components/home/Statistics";
import CTA from "../components/home/CTA";

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <CampusPreview />
      <Statistics />
      <CTA />
    </>
  );
}

export default Home;