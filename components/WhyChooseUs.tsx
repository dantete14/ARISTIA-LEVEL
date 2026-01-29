import React from 'react';
import { Sliders, Users, HandCoins, ClipboardCheck } from 'lucide-react';
import { Reveal } from './ui/Reveal';

interface BenefitItem {
  title: string;
  description: string;
  points: string[];
  icon: React.ElementType;
  color: string;
  borderColor: string;
  iconBg: string;
}

const benefits: BenefitItem[] = [
  {
    title: 'Adaptabilidad e Integración Tecnológica',
    description: 'No imponemos soluciones prefabricadas. Nuestra prioridad es escuchar las necesidades específicas del cliente.',
    points: [
      'Integración Fluida: Nos adaptamos al ecosistema tecnológico actual de la empresa.',
      'Compatibilidad: Aseguramos una integración perfecta con los CRMs y plataformas ya existentes.'
    ],
    icon: Sliders,
    color: 'text-blue-400',
    borderColor: 'border-blue-500/20 group-hover:border-blue-500/40',
    iconBg: 'bg-blue-500/10'
  },
  {
    title: 'Co-creación y Consultoría Estratégica',
    description: 'Creemos firmemente en gestionar el desarrollo del producto junto al cliente.',
    points: [
      'Iteración Continua: Trabajamos en conjunto para lograr una solución robusta y eficiente que refleje fielmente la visión del cliente.',
      'Rol Consultivo: No somos solo desarrolladores; actuamos como consultores estratégicos aportando ideas adicionales.'
    ],
    icon: Users,
    color: 'text-orange-400',
    borderColor: 'border-orange-500/20 group-hover:border-orange-500/40',
    iconBg: 'bg-orange-500/10'
  },
  {
    title: 'Accesibilidad y Presupuesto Responsable',
    description: 'Entendemos que la tecnología disruptiva debe estar al alcance de todos.',
    points: [
      'Enfoque en Pymes: Ajustamos nuestra propuesta al presupuesto de manera responsable para que las pequeñas empresas no se queden atrás.',
      'Calidad Garantizada: La flexibilidad presupuestaria nunca implica sacrificar la calidad, que es nuestra prioridad absoluta.'
    ],
    icon: HandCoins,
    color: 'text-green-400',
    borderColor: 'border-green-500/20 group-hover:border-green-500/40',
    iconBg: 'bg-green-500/10'
  },
  {
    title: 'Garantía de Calidad y Testing (QA)',
    description: 'Nos alejamos completamente de los chatbots genéricos y propensos a fallos.',
    points: [
      'Pruebas Exhaustivas: Antes del despliegue, sometemos cada automatización a pruebas rigurosas, incluyendo casos límite.',
      'Validación Conjunta: Realizamos estas pruebas junto al cliente para asegurar un producto final estable.'
    ],
    icon: ClipboardCheck,
    color: 'text-purple-400',
    borderColor: 'border-purple-500/20 group-hover:border-purple-500/40',
    iconBg: 'bg-purple-500/10'
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="nosotros" className="py-24 bg-apex-bg relative text-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              ¿Por qué asociarte con <span className="text-green-500">Aristeia Level?</span>
            </h2>
            <p className="text-apex-muted text-lg max-w-3xl mx-auto leading-relaxed">
              Entregamos soluciones de IA a medida que impulsan crecimiento real, eficiencia y transparencia para tu negocio.
            </p>
          </Reveal>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((item, index) => (
            <Reveal key={index} delay={index * 100} className="h-full">
              <div className={`h-full bg-[#0a0a0a] rounded-2xl p-8 border transition-all duration-300 group ${item.borderColor}`}>
                {/* Header Card */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-3 rounded-lg ${item.iconBg} ${item.color} shrink-0`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-tight mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 font-medium">{item.description}</p>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-4">
                  {item.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full border border-current shrink-0 ${item.color}`}></span>
                      <span className="text-apex-muted text-sm leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;