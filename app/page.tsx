import Backdrop from '@/components/Backdrop';
import CursorFx from '@/components/CursorFx';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Blogs from '@/components/Blogs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <div className="page">
      <a className="skip" href="#main">Skip to content</a>
      <Backdrop />
      <CursorFx />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <Blogs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
