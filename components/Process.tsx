import React from 'react';
import { Reveal } from './ui/Reveal';
import { CheckCircle2, Zap } from 'lucide-react';

// --- Visual Components ---

const VisualDiscovery = () => (
  <div className="relative w-full h-full min-h-[220px] md:min-h-full flex items-center justify-center bg-gradient-to-br from-purple-900/10 to-transparent overflow-hidden md:rounded-r-2xl rounded-b-2xl md:rounded-bl-none border-t md:border-t-0 md:border-l border-white/5">
     {/* Abstract Phone Calendar */}
     <div className="relative w-36 md:w-48 h-60 md:h-80 bg-[#0F0F0F] rounded-[1.5rem] md:rounded-[2rem] border-[4px] md:border-[6px] border-[#1a1a1a] shadow-2xl transform rotate-[-6deg] hover:rotate-0 transition-transform duration-700 ease-out">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-20 h-3 md:h-4 bg-[#1a1a1a] rounded-b-xl z-20"></div>
        {/* Screen */}
        <div className="w-full h-full bg-black rounded-[1.2rem] md:rounded-[1.6rem] overflow-hidden p-3 md:p-4 relative">
           <div className="flex justify-between items-center mt-4 md:mt-6 mb-4 md:mb-6">
              <span className="text-[10px] md:text-xs text-gray-400 font-medium">March 2026</span>
              <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-red-500"></div>
           </div>
           {/* Calendar Grid */}
           <div className="grid grid-cols-7 gap-1 md:gap-2 mb-4 md:mb-6">
              {[...Array(28)].map((_, i) => (
                 <div key={i} className={`w-3 h-3 md:w-4 md:h-4 rounded-full flex items-center justify-center text-[6px] md:text-[8px] font-medium transition-all ${i === 14 ? 'bg-orange-500 text-white shadow-[0_0_10px_rgba(249,115,22,0.5)] scale-110' : 'text-gray-700'}`}>
                    {i + 1}
                 </div>
              ))}
           </div>
           {/* Event Card */}
           <div className="bg-[#1a1a1a] p-2 md:p-3 rounded-lg md:rounded-xl border-l-2 border-orange-500 shadow-lg">
              <div className="text-[7px] md:text-[9px] text-orange-400 font-bold mb-0.5 md:mb-1 uppercase tracking-wide">10:00 - 11:00</div>
              <div className="text-[8px] md:text-[10px] text-white font-semibold">Reunión Estratégica</div>
              <div className="text-[7px] md:text-[9px] text-gray-500 mt-0.5">Google Meet</div>
              <div className="flex -space-x-1.5 mt-2 md:mt-3">
                 <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-gray-700 border border-black flex items-center justify-center text-[6px] md:text-[8px] text-white">JD</div>
                 <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-gray-600 border border-black flex items-center justify-center text-[6px] md:text-[8px] text-white">AL</div>
              </div>
           </div>
           {/* Incoming Call Overlay Animation */}
           <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <svg className="w-3 h-3 md:w-4 md:h-4 text-white fill-current" viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.23-.23.33-.55.24-1.01a17.27 17.27 0 00-.56-3.53.987.987 0 00-.95-.79H3.97c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-4.04c0-.53-.44-.98-.96-.98z"/></svg>
           </div>
        </div>
     </div>
  </div>
);

const VisualStrategy = () => (
   <div className="relative w-full h-full min-h-[220px] md:min-h-full flex items-center justify-center bg-gradient-to-br from-blue-900/10 to-transparent overflow-hidden md:rounded-r-2xl rounded-b-2xl md:rounded-bl-none border-t md:border-t-0 md:border-l border-white/5">
      {/* Laptop Style */}
      <div className="relative w-[280px] md:w-[340px] group transform scale-90 md:scale-100">
         {/* Screen Frame */}
         <div className="bg-[#1a1a1a] rounded-t-xl p-1.5 pb-0 shadow-2xl border border-[#2a2a2a]">
            {/* Screen Content */}
            <div className="bg-[#050505] rounded-t-md h-36 md:h-44 p-3 md:p-4 overflow-hidden relative flex flex-col items-center justify-center">
               
               {/* Roadmap Graphic */}
               <div className="w-full flex justify-between items-center px-2 mb-4 relative z-10">
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400">
                        <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                     </div>
                     <div className="h-6 md:h-8 w-0.5 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
                  </div>
                  <div className="h-px flex-1 bg-gray-800 mx-2 border-t border-dashed border-gray-600"></div>
                   <div className="flex flex-col items-center gap-2 mt-6 md:mt-8">
                     <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-purple-400">
                        <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                     </div>
                  </div>
               </div>

               {/* Background Grid */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
               
               {/* Floating Badges */}
               <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-white/5 px-1.5 md:px-2 py-0.5 md:py-1 rounded text-[6px] md:text-[8px] text-gray-400 border border-white/5">Scope Defined</div>
               <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-white/5 px-1.5 md:px-2 py-0.5 md:py-1 rounded text-[6px] md:text-[8px] text-gray-400 border border-white/5">Roadmap v1.0</div>

            </div>
         </div>
         {/* Laptop Base */}
         <div className="bg-[#2a2a2a] h-2 md:h-3 rounded-b-xl relative z-10 shadow-lg mx-auto w-[300px] md:w-[360px] -ml-[10px]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 md:w-16 h-1 bg-[#1a1a1a] rounded-b-sm"></div>
         </div>
      </div>
   </div>
);

const VisualMVP = () => (
   <div className="relative w-full h-full min-h-[220px] md:min-h-full flex items-center justify-center bg-gradient-to-br from-emerald-900/10 to-transparent overflow-hidden md:rounded-r-2xl rounded-b-2xl md:rounded-bl-none border-t md:border-t-0 md:border-l border-white/5">
      <div className="relative w-64 md:w-72 bg-[#0F0F0F] rounded-xl border border-gray-800 shadow-2xl p-3 md:p-4 font-mono transform scale-90 md:scale-100">
         {/* Window Controls */}
         <div className="flex items-center justify-between mb-3 md:mb-4 pb-2 md:pb-3 border-b border-gray-800">
            <div className="flex gap-1.5">
               <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#FF5F56]"></div>
               <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#FFBD2E]"></div>
               <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-[#27C93F]"></div>
            </div>
            <div className="text-[7px] md:text-[9px] text-gray-600">mvp_builder — bash — 80x24</div>
         </div>
         {/* Terminal Content */}
         <div className="space-y-2 md:space-y-3 text-[8px] md:text-[10px]">
            <div className="flex items-center gap-2 text-emerald-400 animate-pulse">
               <span className="text-gray-500">➜</span>
               <span>Initializing Core...</span>
            </div>
             <div className="flex items-center gap-2 text-gray-300">
               <CheckCircle2 className="w-2.5 h-2.5 md:w-3 md:h-3 text-emerald-500" />
               <span>Backend Integration</span>
            </div>
             <div className="flex items-center gap-2 text-gray-300">
               <CheckCircle2 className="w-2.5 h-2.5 md:w-3 md:h-3 text-emerald-500" />
               <span>Database Schema</span>
            </div>
            <div className="pt-2">
               <div className="flex justify-between text-gray-500 mb-1 md:mb-1.5">
                  <span>Compiling MVP v0.1</span>
                  <span className="text-white">98%</span>
               </div>
               <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-[98%] bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
               </div>
            </div>
         </div>
         {/* Floating Badge */}
         <div className="absolute -right-2 md:-right-3 -bottom-2 md:-bottom-3 bg-[#111] p-1.5 md:p-2 rounded-lg border border-gray-700 shadow-xl flex items-center gap-1.5 md:gap-2">
             <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-yellow-400 rounded-full animate-ping"></div>
             <span className="text-[8px] md:text-[10px] text-white font-bold">WIP</span>
         </div>
      </div>
   </div>
);

const VisualLaunch = () => (
   <div className="relative w-full h-full min-h-[220px] md:min-h-full flex items-center justify-center bg-gradient-to-br from-indigo-900/10 to-transparent overflow-hidden md:rounded-r-2xl rounded-b-2xl md:rounded-bl-none border-t md:border-t-0 md:border-l border-white/5">
      <div className="w-72 md:w-80 bg-[#0A0A0A] rounded-xl border border-gray-800 shadow-2xl overflow-hidden group transform scale-90 md:scale-100">
          {/* Header */}
          <div className="h-8 md:h-10 bg-[#111] border-b border-gray-800 flex items-center px-3 md:px-4 justify-between">
              <div className="text-[10px] md:text-xs font-bold text-white tracking-wide">Dashboard</div>
              <div className="flex items-center gap-1.5 bg-green-500/10 px-1.5 md:px-2 py-0.5 rounded-full border border-green-500/20">
                  <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[7px] md:text-[9px] text-green-400 font-bold uppercase tracking-wider">Live</span>
              </div>
          </div>
          {/* Chart Area */}
          <div className="p-4 md:p-5 relative">
             <div className="flex items-end gap-1.5 h-24 md:h-28 mb-3 md:mb-4 border-b border-gray-800 pb-2">
                 <div className="w-full bg-indigo-500/20 rounded-sm h-[30%] transition-all duration-1000 group-hover:bg-indigo-500/30"></div>
                 <div className="w-full bg-indigo-500/30 rounded-sm h-[50%] transition-all duration-1000 delay-100 group-hover:bg-indigo-500/40"></div>
                 <div className="w-full bg-indigo-500/40 rounded-sm h-[40%] transition-all duration-1000 delay-200 group-hover:bg-indigo-500/50"></div>
                 <div className="w-full bg-indigo-500/60 rounded-sm h-[70%] transition-all duration-1000 delay-300 group-hover:bg-indigo-500/70"></div>
                 <div className="w-full bg-indigo-500 rounded-sm h-[90%] relative transition-all duration-1000 delay-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                 </div>
             </div>
             <div className="grid grid-cols-2 gap-2 md:gap-3">
                 <div className="bg-[#111] p-2 md:p-2.5 rounded border border-gray-800">
                     <div className="text-[7px] md:text-[9px] text-gray-500 uppercase font-bold mb-0.5">Eficiencia</div>
                     <div className="text-xs md:text-sm font-bold text-white">+124%</div>
                 </div>
                 <div className="bg-[#111] p-2 md:p-2.5 rounded border border-gray-800">
                     <div className="text-[7px] md:text-[9px] text-gray-500 uppercase font-bold mb-0.5">Status</div>
                     <div className="text-xs md:text-sm font-bold text-green-400">Stable</div>
                 </div>
             </div>
          </div>
      </div>
   </div>
);

// --- Data ---

const steps = [
  {
    tag: 'DESCUBRIMIENTO',
    title: 'Reunión Inicial',
    subtitle: '(Consultoría y Análisis)',
    description: 'Agendamos una reunión estratégica para analizar en conjunto los cuellos de botella y las necesidades actuales de la empresa. El objetivo es comprender a fondo los desafíos únicos del cliente antes de proponer tecnología.',
    Visual: VisualDiscovery,
    tagColor: 'text-orange-400',
    tagBorder: 'border-orange-500/30'
  },
  {
    tag: 'PLANEACIÓN',
    title: 'Kickoff de Estrategia',
    subtitle: '(Planificación)',
    description: 'Diseñamos una solución personalizada adaptada estrictamente a la situación detectada y a los objetivos de negocio del cliente. Se define el alcance y la hoja de ruta.',
    Visual: VisualStrategy,
    tagColor: 'text-blue-400',
    tagBorder: 'border-blue-500/30'
  },
  {
    tag: 'DESARROLLO',
    title: 'Construcción del MVP',
    subtitle: '(Desarrollo y Testing)',
    description: 'Iniciamos una fase de desarrollo rápido y pruebas controladas para materializar la visión en el menor tiempo posible. Trabajamos con iteraciones conjuntas. Validamos el funcionamiento paso a paso para asegurar que el resultado final cumpla con las expectativas.',
    Visual: VisualMVP,
    tagColor: 'text-emerald-400',
    tagBorder: 'border-emerald-500/30'
  },
  {
    tag: 'LANZAMIENTO',
    title: 'Despliegue Final',
    subtitle: '(Lanzamiento y Capacitación)',
    description: 'Realizamos el lanzamiento de la solución a escala real. Esta etapa incluye la capacitación del equipo del cliente para garantizar operaciones fluidas y autonomía desde el primer día de uso.',
    Visual: VisualLaunch,
    tagColor: 'text-indigo-400',
    tagBorder: 'border-indigo-500/30'
  }
];

const Process: React.FC = () => {
  return (
    <section id="proceso" className="py-12 md:py-24 bg-apex-bg relative text-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <Reveal>
             <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-gray-800 bg-[#111] shadow-sm mb-4 md:mb-6">
                 <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white animate-pulse"></div>
                 <span className="text-[10px] md:text-xs font-medium text-gray-300">Nuestro Proceso</span>
             </div>
            <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 md:mb-6 tracking-tight">Framework de desarrollo</h2>
            <p className="text-apex-muted text-sm md:text-lg max-w-2xl mx-auto leading-relaxed px-2">
               Un enfoque simplificado para transformar tu negocio con IA y soluciones personalizadas.
            </p>
          </Reveal>
        </div>

        {/* Steps Grid */}
        <div className="space-y-4 md:space-y-8">
            {steps.map((step, index) => (
                <Reveal key={index} delay={index * 100}>
                    <div className="bg-[#050505] rounded-xl md:rounded-2xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-colors duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[auto] md:min-h-[300px]">
                            {/* Text Content */}
                            <div className="p-6 md:p-12 flex flex-col justify-center order-2 md:order-1">
                                <div className={`inline-block self-start px-2 py-0.5 md:px-3 md:py-1 rounded text-[8px] md:text-[10px] font-bold tracking-widest border mb-3 md:mb-4 ${step.tagColor} ${step.tagBorder} bg-opacity-5`}>
                                    {step.tag}
                                </div>
                                <h3 className="text-xl md:text-4xl font-bold text-white mb-1 md:mb-2 leading-tight">
                                    {step.title}
                                </h3>
                                <h4 className="text-sm md:text-lg text-gray-500 mb-3 md:mb-6 font-medium">{step.subtitle}</h4>
                                <p className="text-gray-400 leading-relaxed text-xs md:text-base">
                                    {step.description}
                                </p>
                            </div>
                            
                            {/* Visual Content */}
                            <div className="bg-[#0a0a0a] relative order-1 md:order-2">
                                <step.Visual />
                            </div>
                        </div>
                    </div>
                </Reveal>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Process;