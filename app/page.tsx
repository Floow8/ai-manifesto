import Hero from '@/components/Hero';
import Values from '@/components/Values';
import Principles from '@/components/Principles';
import Signatories from '@/components/Signatories';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Values />
      <Principles />
      <Signatories />
      <Footer />
    </main>
  );
}
