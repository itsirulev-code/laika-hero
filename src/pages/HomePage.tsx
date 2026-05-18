import { Hero } from "../components/Hero";
import { SloganScreen } from "../components/SloganScreen";
import { Services } from "../components/Services";
import { Portfolio } from "../components/Portfolio";
import { Testimonials } from "../components/Testimonials";

export function HomePage() {
  return (
    <>
      <Hero />
      <SloganScreen />
      <Services />
      <Portfolio />
      <Testimonials />
    </>
  );
}
