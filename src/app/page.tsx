import { pageMetadata, description } from '../lib/seo';
import StructuredData from '../components/StructuredData';
import { InteractionProvider } from '../components/ui/Interactions';
import Analytics from '../components/Analytics';
import Navigation from '../components/sections/Navigation';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Professionals from '../components/sections/Professionals';
import Services from '../components/sections/Services';
import Faq from '../components/sections/Faq';
import Contact from '../components/sections/Contact';
import Footer from '../components/sections/Footer';
import ServiceModals from '../components/sections/ServiceModals';
import PageMotion from '../components/ui/PageMotion';
export const metadata = pageMetadata(
  'Abogados en Posadas y Apóstoles, Misiones | Cassettai & Acosta',
  description,
  '/',
);

export default function Page() {
  return (
    <InteractionProvider>
      <Analytics />
      <StructuredData />
      <Navigation />
      <PageMotion />
      <main id="contenido">
        <Hero />
        <About />
        <Services />
        <Professionals />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ServiceModals />
    </InteractionProvider>
  );
}
