import React, { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { MetricItem } from '../types';

const metricsSet1: MetricItem[] = [
  { value: '70%', label: 'Ahorro Tiempo', subLabel: 'Administrativo' },
  { value: '0%', label: 'Error Humano', subLabel: 'Digitación' },
  { value: '24/7', label: 'Disponibilidad', subLabel: 'Atención' },
  { value: '+65%', label: 'Leads', subLabel: 'Calificados' },
];

const metricsSet2: MetricItem[] = [
  { value: '+35%', label: 'Aumento Ventas', subLabel: 'Recuperación' },
  { value: '+1k', label: 'Datos', subLabel: 'Recopilados' },
  { value: '+60%', label: 'Retención', subLabel: 'Clientes' },
  { value: '100%', label: 'Conformidad', subLabel: 'Garantizada' },
];

const Metrics: React.FC = () => {
  const [activeSet, setActiveSet] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setActiveSet((prev) => (prev === 0 ? 1 : 0));
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentMetrics = activeSet === 0 ? metricsSet1 : metricsSet2;

  return (
    <section className="py-12 md:py-20 text-black">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-16">
           <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-4 md:mb-6">
                 <TrendingUp className="w-3 h-3 md:w-4 md:h-4 text-gray-500" />
                 <span className="text-[10px] md:text-xs font-medium text-gray-600">Mejoras en las industrias</span>
              </div>
              <h2 className="text-2xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 tracking-tight">Resultados promedio</h2>
              <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed px-2">
                  Soluciones adaptables a cualquier modelo de negocio. Transformamos procesos y generamos impacto cuantificable.
              </p>
           </Reveal>
        </div>
        
        <Reveal>
          {/* Changed grid-cols-1 to grid-cols-2 for mobile to compact the view */}
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 transition-opacity duration-500 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {currentMetrics.map((item, index) => (
              <div key={index} className="text-center group hover:bg-white p-3 md:p-6 rounded-lg transition-all duration-300 border border-transparent hover:border-gray-200 hover:shadow-lg">
                <div className="text-2xl md:text-5xl font-bold text-black mb-1 md:mb-2 group-hover:scale-105 transition-transform duration-300">
                  {item.value}
                </div>
                <div className="text-gray-900 font-medium text-xs md:text-lg mb-0.5 md:mb-1">{item.label}</div>
                <div className="text-gray-500 text-[10px] md:text-sm">{item.subLabel}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Metrics;