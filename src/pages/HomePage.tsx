import { Header } from '../components/Header';
import Hero from '../components/Hero';
import { Stats } from '../components/Stats';
import { SpecialFeatures } from '../components/SpecialFeatures';
import { MissionVision } from '../components/MissionVision';
import { Products } from '../components/Products';
import { TopFlavours } from '../components/TopFlavours';
import { Testimonial } from '../components/Testimonial';
import { Footer } from '../components/Footer';

export function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Stats />
      <SpecialFeatures />
      <MissionVision />
      <Products />
      <TopFlavours />
      <Testimonial />
      <Footer />
    </>
  );
}