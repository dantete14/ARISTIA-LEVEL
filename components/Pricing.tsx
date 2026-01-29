import React from 'react';
import { Scale, Lightbulb, Wallet, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { Reveal } from './ui/Reveal';

interface PricingProps {
  onContactClick: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onContactClick }) => {
  return (
    <section id="pricing" className="py-12 md:py-24 relative bg-[#050505] scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <Reveal>
            <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 md:mb-6 tracking-tight">Precios e inversión</h2>
            <p className="text-apex-muted text-sm md:text-lg max-w-3xl mx-auto leading-relaxed px-2">
              No trabajamos con tarifas rígidas. Nuestros presupuestos son flexibles y se adaptan a la realidad financiera de cada negocio.
            </p>
          </Reveal>
        </div>

        {/* Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
          
          {/* Card 1: Adaptabilidad */}
          <Reveal delay={100} className="h-full">
            <div className="h-full bg-[#0a0a0a] border border-white/10 rounded-xl md:rounded-2xl p-6 md:p-8 hover:border-white/20 transition-colors group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Scale className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4">Adaptabilidad y Calidad</h3>
              <p className="text-gray-400 text-xs md:text-base mb-4 md:mb-6 leading-relaxed">
                Nos ajustamos a tu presupuesto ofreciendo la mejor solución posible dentro de ese rango.
              </p>
              <div className="bg-[#111] rounded-lg p-3 md:p-4 border border-white/5">
                <p className="text-xs md:text-sm text-gray-300">
                  <span className="text-white font-bold block mb-1">Alcance vs. Calidad</span>
                  Un ajuste presupuestario implica una adaptación en el alcance, nunca en la calidad.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Viabilidad */}
          <Reveal delay={200} className="h-full">
            <div className="h-full bg-[#0a0a0a] border border-white/10 rounded-xl md:rounded-2xl p-6 md:p-8 hover:border-white/20 transition-colors group">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-orange-500/20 transition-colors">
                <Lightbulb className="w-5 h-5 md:w-6 md:h-6 text-orange-400" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4">Viabilidad del Proyecto</h3>
              <p className="text-gray-400 text-xs md:text-base mb-4 md:mb-6 leading-relaxed">
                Si la solicitud inicial supera el presupuesto, no descartamos el proyecto; buscamos alternativas.
              </p>
              <div className="bg-[#111] rounded-lg p-3 md:p-4 border border-white/5 flex gap-3 items-start">
                 <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-orange-400 mt-0.5 shrink-0" />
                 <p className="text-xs md:text-sm text-gray-300">
                   Rediseñamos la estrategia para encontrar un enfoque diferente que haga viable la implementación.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Cost Breakdown (Full Width) */}
        <Reveal delay={300}>
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl md:rounded-2xl p-6 md:p-10 mb-4 md:mb-6 hover:border-white/20 transition-colors relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

             <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-500/10 rounded-xl flex items-center justify-center shrink-0">
                  <Wallet className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
                </div>
                <h3 className="text-lg md:text-2xl font-bold text-white">Desglose de Costos</h3>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 relative z-10">
                {/* Costo Fijo */}
                <div className="relative pl-4 md:pl-6 border-l-2 border-purple-500/30">
                  <h4 className="text-sm md:text-lg font-bold text-white mb-1 md:mb-2 flex items-center gap-2">
                    <span className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-purple-500/20 text-purple-400 text-[10px] md:text-xs flex items-center justify-center">A</span>
                    Costo Fijo (Inversión Única)
                  </h4>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                    Servicio de desarrollo, implementación y asesoría inicial. Pago único.
                  </p>
                </div>

                {/* Costo Variable */}
                <div className="relative pl-4 md:pl-6 border-l-2 border-green-500/30">
                  <h4 className="text-sm md:text-lg font-bold text-white mb-1 md:mb-2 flex items-center gap-2">
                    <span className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-green-500/20 text-green-400 text-[10px] md:text-xs flex items-center justify-center">B</span>
                    Costo Variable (Operativo)
                  </h4>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                    Consumo de servicios externos (ej. API Keys). Tú eres dueño de tus llaves.
                  </p>
                </div>
             </div>
          </div>
        </Reveal>

        {/* Optimization (Full Width Highlight) */}
        <Reveal delay={400}>
           <div className="bg-gradient-to-r from-emerald-900/10 to-[#0a0a0a] border border-emerald-500/20 rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500/10 rounded-full flex items-center justify-center shrink-0">
                 <Cpu className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" />
              </div>
              <div className="flex-1 text-center md:text-left">
                 <h4 className="text-white font-bold mb-1 text-sm md:text-base">Optimización de Costos Variables</h4>
                 <p className="text-xs md:text-sm text-gray-400">
                    Programamos flujos optimizados para reducir al máximo el consumo de recursos externos.
                 </p>
              </div>
              <button 
                onClick={onContactClick}
                className="w-full md:w-auto px-6 py-2.5 bg-white text-black text-xs md:text-sm font-bold rounded hover:bg-gray-200 transition-colors whitespace-nowrap"
              >
                 Cotizar Proyecto
              </button>
           </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Pricing;