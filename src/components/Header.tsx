import { Languages } from 'lucide-react';

export function Header() {
  const scrollToTranslator = () => {
    const element = document.getElementById('translator');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-yellow-500/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 rounded-md bg-yellow-400 flex items-center justify-center">
              <Languages className="w-5 h-5 text-black font-bold" />
            </div>
            <span className="text-xl sm:text-2xl font-bold text-yellow-400">
              TraduzPro
            </span>
          </div>

          <button
            onClick={scrollToTranslator}
            className="px-4 py-2 sm:px-5 sm:py-2 bg-yellow-400 text-black rounded-md font-semibold hover:bg-yellow-300 transition-colors duration-300 text-sm sm:text-base"
          >
            Traduzir
          </button>
        </div>
      </div>
    </header>
  );
}
