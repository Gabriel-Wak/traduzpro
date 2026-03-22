import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToTranslator = () => {
    const element = document.getElementById('translator');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-20 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-white">
            Tradução de Textos
            <br />
            <span className="text-yellow-400">Simples e Rápida</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300 mb-8 sm:mb-10 max-w-2xl mx-auto">
            Traduza seus textos entre múltiplos idiomas com uma interface limpa e intuitiva
          </p>

          <button
            onClick={scrollToTranslator}
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3 bg-yellow-400 text-black rounded-md font-semibold hover:bg-yellow-300 transition-colors duration-300 text-sm sm:text-base"
          >
            Começar
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
