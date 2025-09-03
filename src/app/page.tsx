import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Pricing from '@/components/sections/Pricing';
import Testimonials from '@/components/sections/Testimonials';
import Events from '@/components/sections/Events';
import Faq from '@/components/sections/Faq';
import Careers from '@/components/sections/Careers';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Testimonials />
        <Events />
        <Faq />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
