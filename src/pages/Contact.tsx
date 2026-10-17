import PageHero from '../components/sections/PageHero';
import ContactSection from '../components/sections/Contact';
import { usePageTitle } from '../app/usePageTitle';
import { site } from '../config/site';

export default function Contact() {
  usePageTitle('Contact Us');

  return (
    <>
      <PageHero
        badge="Get In Touch"
        title="Let's Build Something"
        highlight="Exceptional"
        description="Tell us about your product goals — we respond within one business day. Prefer to talk? Call or WhatsApp us anytime during work hours."
      />

      <ContactSection showHeader={false} />

      {/* Map */}
      <section className="relative pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03]">
            <iframe
              title={`${site.name} location map`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="block w-full h-72 sm:h-96 grayscale-[40%] invert-[90%] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
