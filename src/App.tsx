import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TranslatorCard } from './components/TranslatorCard';
import { Features } from './components/Features';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative z-10">
        <Header />
        <Hero />
        <TranslatorCard />
        <Features />
        <Footer />
      </div>
    </div>
  );
}

export default App;
