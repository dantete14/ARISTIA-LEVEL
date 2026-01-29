import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Reveal } from './ui/Reveal';

const rotatingWords = ["Inteligencia", "Eficiencia", "Rapidez", "Automatizaciones", "Ideas"];

const Hero: React.FC = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setIsFading(false);
      }, 200); // Tiempo de desvanecimiento
    }, 3000); // Cambio cada 3 segundos

    return () => clearInterval(interval);
  }, []);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100; // Ajuste para el header fijo
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center justify-center pt-24 md:pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.05] hero-grid pointer-events-none"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-white opacity-[0.03] blur-[80px] md:blur-[120px] rounded-full pointer-events-none"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] md:text-xs text-apex-muted mb-6 md:mb-8 tracking-wider">
            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500 animate-pulse"></span>
            SOLUCIONES CORPORATIVAS AI V2.0
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold text-white leading-tight mb-4 md:mb-6 tracking-tight flex flex-col items-center">
            <span>Escala tu negocio con</span>
            <span 
              className={`inline-block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 transition-opacity duration-300 ease-in-out mt-1 md:mt-2 pb-2 md:pb-4 ${isFading ? 'opacity-0' : 'opacity-100'}`}
            >
              {rotatingWords[currentWordIndex]}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-xs md:text-lg text-apex-muted max-w-3xl mx-auto mb-8 md:mb-10 leading-relaxed px-4 md:px-0">
            El futuro de tu empresa no es manual, es autónomo. Somos una consultora especializada en convertir negocios tradicionales en máquinas de crecimiento impulsadas por Agentes Inteligentes.
          </p>
        </Reveal>

        <Reveal delay={300} className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-6 md:px-0">
          <button 
            onClick={() => handleScrollTo('casos-de-exito')}
            className="px-6 py-3 md:px-8 md:py-4 bg-white text-black text-xs md:text-base font-semibold rounded-sm hover:bg-gray-200 transition-colors w-full sm:w-auto flex items-center justify-center gap-2 group"
          >
            Ver Casos de Éxito
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => handleScrollTo('servicios')}
            className="px-6 py-3 md:px-8 md:py-4 border border-white/20 text-white text-xs md:text-base font-medium rounded-sm hover:bg-white/5 transition-colors w-full sm:w-auto"
          >
            Nuestros Servicios
          </button>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;