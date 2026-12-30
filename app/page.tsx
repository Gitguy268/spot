import { Footer } from '@/components/Footer';
import { FAQ } from '@/components/sections/FAQ';
import { Hero } from '@/components/sections/Hero';
import { Newsletter } from '@/components/sections/Newsletter';
import PhotoStories from '@/components/sections/PhotoStories';
import TestimonialsAccordion from '@/components/sections/TestimonialsAccordion';
import CelebsGallery from '@/components/sections/CelebsGallery';
import SpotCollection from '@/components/sections/SpotCollection';

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <main className="w-full">
        <Hero />
        <PhotoStories />
        <TestimonialsAccordion />
        <CelebsGallery />
        <SpotCollection />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
