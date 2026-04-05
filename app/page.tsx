import Navbar from '@/components/Navbar';
import HeroScroll from '@/components/HeroScroll';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-[#050505]">
      <Navbar />
      <HeroScroll />
      <About />
      <Menu />
      <Contact />
      <Footer />
    </main>
  );
}
