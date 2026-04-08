import Navbar        from '../components/layout/Navbar';
import Footer        from '../components/layout/Footer';
import Hero          from '../components/sections/Hero';
import Services      from '../components/sections/Services';
import WhyUs         from '../components/sections/WhyUs';
import Projects      from '../components/sections/Projects';
import Testimonials  from '../components/sections/Testimonials';
import Contact       from '../components/sections/Contact';
import WhatsAppFAB   from '../components/ui/WhatsAppFAB';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070511] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
