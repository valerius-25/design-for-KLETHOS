import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ErasSection } from './components/ErasSection';
import { EditorialSection } from './components/EditorialSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <HeroSlider />
        <ErasSection />
        <EditorialSection />
      </main>
      <Footer />
    </div>
  );
}