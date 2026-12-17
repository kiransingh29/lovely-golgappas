import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FlavoursSection from './components/FlavoursSection';
import PartiesSection from './components/PartiesSection';
import StorySection from './components/StorySection';
import HowToBookSection from './components/HowToBookSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FlavoursSection />
        <PartiesSection />
        <StorySection />
        <HowToBookSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
