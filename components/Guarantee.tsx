import React from 'react';
import { ShieldCheck, Lock, Wrench } from 'lucide-react';
import { Reveal } from './ui/Reveal';

const Guarantee: React.FC = () => {
  return (
    <section id="garantia" className="py-20 bg-apex-card border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <Reveal delay={0}>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Garantía de Reembolso</h3>
              <p className="text-apex-muted text-sm leading-relaxed">
                Si el sistema falla críticamente por error nuestro en los primeros 30 días, devolvemos el 100% de la inversión. Sin letra chica.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Privacidad Total</h3>
              <p className="text-apex-muted text-sm leading-relaxed">
                Arquitectura 'Stateless'. No guardamos tus datos ni entrenamos modelos con ellos. Tus API Keys son tuyas.
              </p>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                <Wrench className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Soporte Técnico</h3>
              <p className="text-apex-muted text-sm leading-relaxed">
                Si el bot cae por error de código, la reparación es gratuita e inmediata. Prioridad absoluta a la estabilidad.
              </p>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Guarantee;