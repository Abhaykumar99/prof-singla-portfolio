import Hero             from '@/components/sections/Hero';
import Stats            from '@/components/sections/Stats';
import About            from '@/components/sections/About';
import Specializations  from '@/components/sections/Specializations';
import Services         from '@/components/sections/Services';
import Research         from '@/components/sections/Research';
import Testimonials     from '@/components/sections/Testimonials';
import GalleryPreview   from '@/components/sections/GalleryPreview';
import FAQ              from '@/components/sections/FAQ';
import Contact          from '@/components/sections/Contact';

/**
 * Home page — assembles all sections in order.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Specializations />
      <Services />
      <Research />
      <Testimonials />
      <GalleryPreview />
      <FAQ />
      <Contact />
    </>
  );
}
