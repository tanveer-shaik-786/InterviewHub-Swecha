import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Statistics from '../components/landing/Statistics';
import Testimonials from '../components/landing/Testimonials';

export default function LandingPage() {
  return (
    <div className="w-full">
      <Hero />
      <Features />
      <Statistics />
      <Testimonials />
    </div>
  );
}
