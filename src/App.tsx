import { MotionConfig } from 'framer-motion';
import Nav from '@/sections/Nav';
import Hero from '@/sections/Hero';
import WhoAmI from '@/sections/WhoAmI';
import Brands from '@/sections/Brands';
import Token2049 from '@/sections/Token2049';
import Videography from '@/sections/Videography';
import Polymarket from '@/sections/Polymarket';
import Niche from '@/sections/Niche';
import CaseStudy from '@/sections/CaseStudy';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-white text-neutral-900">
      <Nav />
      <main>
        <Hero />
        <Brands />
        <WhoAmI />
        <Token2049 />
        <Videography />
        <Polymarket />
        <CaseStudy />
        <Niche />
        <Contact />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}
