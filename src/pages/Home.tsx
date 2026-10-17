import Hero          from '../components/sections/Hero';
import Services      from '../components/sections/Services';
import WhyUs         from '../components/sections/WhyUs';
import Projects      from '../components/sections/Projects';
import Testimonials  from '../components/sections/Testimonials';
import Contact       from '../components/sections/Contact';
import { usePageTitle } from '../app/usePageTitle';

export default function Home() {
  usePageTitle();

  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
      <Projects />
      <Testimonials />
      <Contact />
    </>
  );
}
