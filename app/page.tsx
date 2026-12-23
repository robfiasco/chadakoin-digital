import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Offers from '@/components/Offers';
import CarePlan from '@/components/CarePlan';
import ChadakoinNow from '@/components/ChadakoinNow';
import GoldenSpikeGoods from '@/components/GoldenSpikeGoods';
import Portfolio from '@/components/Portfolio';
import HowIWork from '@/components/HowIWork';
import FlexiblePayment from '@/components/FlexiblePayment';
import Partners from '@/components/Partners';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  alternates: { canonical: 'https://chadakoindigital.com' },
};

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main" className="relative">
        <Hero />
        <Offers />
        <CarePlan />
        <ChadakoinNow />
        <GoldenSpikeGoods />
        <Portfolio />
        <HowIWork />
        <FlexiblePayment />
        <Partners />
        <About />
        <Contact hasPhone={Boolean(process.env.CONTACT_PHONE)} />
      </main>
      <Footer />
    </>
  );
}
