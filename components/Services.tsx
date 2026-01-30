import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Check, Mic, Search, FileText, Mail, MessageSquare, Target, Workflow, Bot, Database, Globe, Filter, User, Zap } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { ServiceItem } from '../types';
import { WhatsAppIcon, InstagramIcon, LinkedInIcon, FacebookIcon, GoogleIcon, HubSpotIcon, ShopifyIcon, SlackIcon, OpenAIIcon, AnthropicIcon } from './BrandIcons';

interface ExtendedServiceItem extends ServiceItem {
  logos?: React.FC<{ className?: string }>[];
  badge?: string;
  badgeColor?: string;
  renderVisual: () => React.ReactNode;
}

const Services: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPageDesktop = 3;
  const itemsPerPageMobile = 4; // Show 4 items on mobile (2x2 grid)

  // --- Visual Components for each Card (Scaled via CSS transform in the container for mobile) ---

  const WebAppVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-sky-50/30">
        {/* Browser Window */}
        <div className="relative w-40 h-28 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-10 flex flex-col transform -translate-x-4">
            {/* Header */}
            <div className="h-5 bg-gray-50 border-b border-gray-100 flex items-center px-2 gap-1">
                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
            </div>
            {/* Content Skeleton */}
            <div className="p-3 grid grid-cols-2 gap-2">
                <div className="h-8 bg-gray-100 rounded animate-pulse col-span-2"></div>
                <div className="h-10 bg-blue-50/50 rounded col-span-1"></div>
                <div className="h-10 bg-blue-50/50 rounded col-span-1"></div>
            </div>
        </div>

        {/* Mobile Phone Floating */}
        <div className="absolute right-8 md:right-12 bottom-4 w-14 h-24 bg-gray-900 rounded-[1rem] border-[3px] border-gray-800 shadow-xl z-20 flex flex-col overflow-hidden animate-[float_4s_ease-in-out_infinite]">
             {/* Notch */}
             <div className="h-3 bg-gray-800 w-full flex justify-center relative">
                <div className="w-6 h-1.5 bg-black rounded-b-md absolute top-0"></div>
             </div>
             {/* Screen App Interface */}
             <div className="bg-white flex-1 p-1 flex flex-col gap-1.5 pt-2">
                <div className="w-full h-6 bg-sky-100 rounded-md"></div>
                <div className="flex gap-1">
                    <div className="w-full h-8 bg-gray-100 rounded-md"></div>
                    <div className="w-full h-8 bg-gray-100 rounded-md"></div>
                </div>
             </div>
        </div>
    </div>
  );

  const ChatVisual = () => (
    <div className="relative w-full h-full flex flex-col justify-center items-center p-4 bg-gray-50/50">
      <div className="w-full max-w-[220px] space-y-3">
        {/* User Message */}
        <div className="flex justify-start opacity-0 animate-[chatLoop1_5s_infinite]">
          <div className="bg-gray-200 text-gray-600 text-[10px] px-3 py-2 rounded-2xl rounded-tl-none shadow-sm max-w-[80%]">
            Hola, ¿tienen disponibilidad?
          </div>
        </div>
        {/* Bot Message */}
        <div className="flex justify-end opacity-0 animate-[chatLoop2_5s_infinite]">
          <div className="bg-blue-600 text-white text-[10px] px-3 py-2 rounded-2xl rounded-tr-none shadow-md max-w-[80%] flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
            ¡Sí! Atención 24/7 disponible.
          </div>
        </div>
      </div>
    </div>
  );

  const InstaVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-pink-50/30">
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px] shadow-lg">
           <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
              <InstagramIcon className="w-8 h-8" />
           </div>
        </div>
        {/* Heart Notification */}
        <div className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm animate-[bounce_2s_infinite]">
          <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </div>
        {/* Message bubbles floating */}
        <div className="absolute top-1/2 -right-12 bg-white px-2 py-1 rounded-lg shadow-sm text-[8px] text-gray-500 animate-[fadeIn_1s_ease-in-out_infinite_alternate]">DM +1</div>
      </div>
    </div>
  );

  const CartVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-orange-50/50">
      <div className="relative group">
        <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shadow-orange-200 shadow-xl">
          <ShoppingCart className="w-8 h-8 text-white" />
        </div>
        {/* Recovery Badge Animation */}
        <div className="absolute -bottom-3 -right-3 bg-green-500 text-white px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-md animate-[slideUpFade_2s_ease-in-out_infinite]">
          <Check className="w-3 h-3" />
          Recuperado
        </div>
      </div>
    </div>
  );

  const OCRVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-blue-50/30">
      <div className="relative w-16 h-20 bg-white border border-gray-200 rounded-lg shadow-md flex flex-col items-center pt-3 overflow-hidden">
        <div className="w-10 h-1 bg-gray-200 mb-1 rounded"></div>
        <div className="w-8 h-1 bg-gray-200 mb-1 rounded"></div>
        <div className="w-10 h-1 bg-gray-200 mb-1 rounded"></div>
        <div className="w-6 h-1 bg-gray-200 mb-1 rounded"></div>
        
        {/* Scanning Line */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent to-blue-400/20 border-b border-blue-500 animate-[scan_2s_linear_infinite]"></div>
      </div>
      {/* Extracted Data Bubble */}
      <div className="absolute top-1/2 left-1/2 translate-x-4 bg-black text-white text-[8px] px-2 py-1 rounded-md animate-[fadeIn_0.5s_ease-out_1s_forwards] opacity-0">
        Total: $450
      </div>
    </div>
  );

  const VoiceVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-purple-50/30">
       <div className="relative z-10 w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center shadow-lg text-white">
         <Mic className="w-6 h-6" />
       </div>
       {/* Ripple Effects */}
       <div className="absolute w-14 h-14 bg-purple-400 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-30"></div>
       <div className="absolute w-20 h-20 border border-purple-300 rounded-full animate-[pulse_2s_infinite]"></div>
    </div>
  );

  const OutreachVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-blue-50/30">
      <div className="w-48 bg-white p-3 rounded-lg shadow-md border border-gray-100 flex flex-col gap-2">
         {/* List of leads */}
         <div className="flex items-center gap-2 p-1.5 rounded bg-gray-50 opacity-50">
             <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
             <div className="w-20 h-2 bg-gray-200 rounded"></div>
         </div>
         {/* Active Lead */}
         <div className="flex items-center gap-2 p-1.5 rounded bg-blue-50 border border-blue-100 relative overflow-visible">
             <div className="w-6 h-6 bg-blue-200 rounded-full"></div>
             <div className="w-20 h-2 bg-blue-200 rounded"></div>
             
             {/* Sending Message Animation */}
             <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-black text-white text-[8px] px-2 py-1 rounded-md rounded-bl-none whitespace-nowrap animate-[slideRightFade_2.5s_infinite]">
                Hola! 👋 Te enviamos info...
             </div>
         </div>
         <div className="flex items-center gap-2 p-1.5 rounded bg-gray-50 opacity-50">
             <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
             <div className="w-20 h-2 bg-gray-200 rounded"></div>
         </div>
      </div>
    </div>
  );

  const EmailVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-green-50/30">
       <div className="relative">
          <div className="w-16 h-12 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-center relative z-10">
            <Mail className="w-6 h-6 text-gray-400" />
          </div>
          {/* Flying Paper Plane */}
          <div className="absolute top-0 left-0 text-green-500 animate-[flyPlane_3s_linear_infinite]">
             <svg className="w-6 h-6 rotate-45 transform" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </div>
       </div>
    </div>
  );

  const LeadQualVisual = () => (
    <div className="relative w-full h-full flex flex-col justify-center items-center bg-orange-50/30 gap-4">
        <div className="flex items-center gap-4">
            {/* Input Source */}
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-green-500 animate-[pulse_2s_infinite]">
                <WhatsAppIcon className="w-6 h-6" />
            </div>
            
            {/* Filter Process */}
            <div className="text-gray-400 animate-[slideRightFade_1.5s_infinite]">
                <Filter className="w-5 h-5" />
            </div>

            {/* Qualified Lead Card */}
            <div className="w-24 bg-white p-2 rounded shadow-md border-l-4 border-green-500 animate-[fadeIn_0.5s_ease-out_forwards]">
                <div className="flex items-center gap-1 mb-1">
                    <User className="w-3 h-3 text-gray-500" />
                    <div className="w-10 h-1.5 bg-gray-200 rounded"></div>
                </div>
                <div className="w-full h-1 bg-gray-100 rounded mb-1"></div>
                <div className="flex justify-end">
                    <div className="bg-green-100 text-green-700 text-[6px] px-1 rounded font-bold">HOT LEAD</div>
                </div>
            </div>
        </div>
    </div>
  );

  const IntegrationVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-indigo-50/30">
        <div className="relative w-48 h-32 flex justify-center items-center">
            {/* Center Hub */}
            <div className="absolute z-10 w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg text-white">
                <Workflow className="w-6 h-6" />
            </div>
            {/* Orbiting Satellites */}
            <div className="absolute w-full h-full animate-[spin_10s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 bg-white p-1.5 rounded-full shadow-sm text-green-500"><WhatsAppIcon className="w-4 h-4"/></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-4 bg-white p-1.5 rounded-full shadow-sm text-blue-500"><GoogleIcon className="w-4 h-4"/></div>
                <div className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 bg-white p-1.5 rounded-full shadow-sm text-orange-500"><HubSpotIcon className="w-4 h-4"/></div>
                <div className="absolute right-0 top-1/2 translate-x-4 -translate-y-1/2 bg-white p-1.5 rounded-full shadow-sm text-purple-500"><SlackIcon className="w-4 h-4"/></div>
            </div>
            {/* Connecting Lines */}
            <div className="absolute inset-0 border border-indigo-200 rounded-full scale-75 opacity-50"></div>
        </div>
    </div>
  );

  const CustomAgentVisual = () => (
    <div className="relative w-full h-full flex flex-col justify-center items-center p-6 bg-slate-50/50">
        <div className="w-full max-w-[200px] flex flex-col gap-3">
             {/* User Request */}
            <div className="self-start bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg rounded-tl-none text-[10px] shadow-sm animate-[fadeIn_0.5s_ease-out_forwards]">
                Genera reporte de ventas Q3
            </div>
             {/* Agent Processing */}
            <div className="self-end flex items-start gap-2 animate-[fadeIn_0.5s_ease-out_1s_forwards] opacity-0">
                <div className="bg-black text-white px-3 py-2 rounded-lg rounded-tr-none text-[10px] shadow-md">
                    <div className="flex items-center gap-2">
                        <FileText className="w-3 h-3" />
                        <span>Reporte_Q3.pdf</span>
                    </div>
                    <div className="mt-1 text-[8px] text-gray-400">Listo, aquí tienes el análisis.</div>
                </div>
                <Bot className="w-5 h-5 text-black" />
            </div>
        </div>
    </div>
  );

  const ScraperVisual = () => (
    <div className="relative w-full h-full flex justify-center items-center bg-cyan-50/30 gap-6">
        {/* Web Source */}
        <div className="w-20 h-24 bg-white border border-gray-200 rounded shadow-sm flex flex-col overflow-hidden relative">
             <div className="h-4 bg-gray-100 border-b border-gray-200 flex items-center px-1 gap-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
             </div>
             <div className="p-1 space-y-1">
                 <div className="w-full h-1.5 bg-gray-200 rounded"></div>
                 <div className="w-2/3 h-1.5 bg-gray-200 rounded"></div>
                 <div className="w-full h-10 bg-gray-100 rounded mt-1"></div>
             </div>
             {/* Particles Flying */}
             <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-cyan-500 rounded-full animate-[particleFly_2s_infinite]"></div>
        </div>
        
        {/* Database Target */}
        <div className="w-16 h-20 relative">
             <Database className="w-16 h-20 text-cyan-700 absolute bottom-0" strokeWidth={1.5} />
             <div className="absolute -top-2 right-0 bg-green-500 text-white text-[8px] px-1.5 py-0.5 rounded-full animate-bounce">
                +Data
             </div>
        </div>
    </div>
  );


  // --- Data Definition ---

  const services: ExtendedServiceItem[] = [
    {
      title: 'Apps y Webs',
      description: 'Creación de aplicaciones y webs a medida.',
      icon: Globe,
      logos: [GoogleIcon],
      badge: 'Custom Dev',
      badgeColor: 'bg-sky-100 text-sky-800',
      renderVisual: WebAppVisual
    },
    {
      title: 'Chatbots 24/7',
      description: 'Atención automática 24/7, agendamiento y captura de leads en web y redes.',
      icon: MessageSquare,
      logos: [WhatsAppIcon, FacebookIcon],
      badge: 'Soporte 24/7',
      badgeColor: 'bg-green-100 text-green-800',
      renderVisual: ChatVisual
    },
    {
      title: 'Auto DMs',
      description: 'Envía info y ofertas automáticas por DM a nuevos seguidores y comentarios.',
      icon: InstagramIcon,
      logos: [InstagramIcon],
      badge: 'Social Growth',
      badgeColor: 'bg-pink-100 text-pink-800',
      renderVisual: InstaVisual
    },
    {
      title: 'Recupera Carritos',
      description: 'Reactiva ventas perdidas enviando descuentos atractivos vía WhatsApp.',
      icon: ShoppingCart,
      logos: [ShopifyIcon, WhatsAppIcon],
      badge: '+% Ventas',
      badgeColor: 'bg-orange-100 text-orange-800',
      renderVisual: CartVisual
    },
    {
      title: 'Lectura Docs',
      description: 'Digitaliza y extrae automáticamente solo los datos clave de tus documentos.',
      icon: FileText,
      logos: [GoogleIcon],
      badge: '0% Error',
      badgeColor: 'bg-blue-100 text-blue-800',
      renderVisual: OCRVisual
    },
    {
      title: 'Agentes Voz',
      description: 'IA que contesta llamadas, resuelve dudas y gestiona tu agenda por ti.',
      icon: Mic,
      logos: [],
      badge: 'IA Voz',
      badgeColor: 'bg-purple-100 text-purple-800',
      renderVisual: VoiceVisual
    },
    {
      title: 'Prospección B2B',
      description: 'Contacta automáticamente a tu cliente ideal enviando tus servicios a prospectos.',
      icon: Target,
      logos: [LinkedInIcon, HubSpotIcon],
      badge: 'Outreach',
      badgeColor: 'bg-blue-100 text-blue-800',
      renderVisual: OutreachVisual
    },
    {
      title: 'Email Bot',
      description: 'Clasifica y responde correos repetitivos.',
      icon: Mail,
      logos: [GoogleIcon],
      badge: 'Inbox Zero',
      badgeColor: 'bg-green-100 text-green-800',
      renderVisual: EmailVisual
    },
    {
      title: 'Califica Leads',
      description: 'Filtra interesados en automático y entrega al equipo solo ventas listas para cerrar.',
      icon: Check,
      logos: [WhatsAppIcon, HubSpotIcon],
      badge: 'Qualify',
      badgeColor: 'bg-orange-100 text-orange-800',
      renderVisual: LeadQualVisual
    },
    {
      title: 'Integraciones',
      description: 'Unifica CRM, calendario y mensajería para una gestión centralizada.',
      icon: Workflow,
      logos: [SlackIcon, HubSpotIcon],
      badge: 'Unified',
      badgeColor: 'bg-indigo-100 text-indigo-800',
      renderVisual: IntegrationVisual
    },
    {
      title: 'Agente Custom',
      description: 'Tu propio experto IA entrenado para resolver consultas y tareas de tu negocio.',
      icon: Bot,
      logos: [OpenAIIcon, AnthropicIcon],
      badge: 'Custom AI',
      badgeColor: 'bg-slate-100 text-slate-800',
      renderVisual: CustomAgentVisual
    },
    {
      title: 'Web Scraper',
      description: 'Extrae datos de webs automáticamente.',
      icon: Database,
      logos: [GoogleIcon],
      badge: 'Scraper',
      badgeColor: 'bg-cyan-100 text-cyan-800',
      renderVisual: ScraperVisual
    }
  ];

  // Helper for responsive items per page
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
  const itemsPerPage = isMobile ? itemsPerPageMobile : itemsPerPageDesktop;
  const totalPages = Math.ceil(services.length / itemsPerPage);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + itemsPerPage) % (totalPages * itemsPerPage));
  };

  const prevSlide = () => {
    setStartIndex((prev) => {
      const newIndex = prev - itemsPerPage;
      return newIndex < 0 ? (totalPages - 1) * itemsPerPage : newIndex;
    });
  };

  const visibleServices = [];
  for (let i = 0; i < itemsPerPage; i++) {
    const index = (startIndex + i) % services.length;
    visibleServices.push(services[index]);
  }

  return (
    <section id="servicios" className="py-12 md:py-24 relative overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <Reveal>
          <div className="text-center mb-6 md:mb-16">
             <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-4 md:mb-6">
                 <Zap className="w-3 h-3 md:w-4 md:h-4 text-gray-500" />
                 <span className="text-[10px] md:text-xs font-medium text-gray-600">Automatizaciones 24/7</span>
            </div>
            <h2 className="text-2xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-6 tracking-tight">Ecosistema de soluciones</h2>
            <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed px-2">
              Sistemas automatizados que gestionan interacciones, califican leads y reservan citas 24/7.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          {/* Navigation Buttons - Adjusted Size and Position for Mobile */}
          <button 
            onClick={prevSlide}
            className="absolute -left-2 md:-left-16 top-1/2 -translate-y-1/2 z-20 bg-gray-100/80 md:bg-gray-100 hover:bg-gray-900 hover:text-white text-gray-900 p-1 md:p-4 rounded-full backdrop-blur-md transition-all duration-300 group shadow-md"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-4 h-4 md:w-8 md:h-8 group-hover:scale-110 transition-transform" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute -right-2 md:-right-16 top-1/2 -translate-y-1/2 z-20 bg-gray-100/80 md:bg-gray-100 hover:bg-gray-900 hover:text-white text-gray-900 p-1 md:p-4 rounded-full backdrop-blur-md transition-all duration-300 group shadow-md"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-4 h-4 md:w-8 md:h-8 group-hover:scale-110 transition-transform" />
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-8 relative z-10">
            {visibleServices.map((service, index) => (
              <div key={`${startIndex}-${index}`} className="animate-fadeIn h-full">
                <div className="bg-white rounded-xl md:rounded-[2rem] h-[220px] md:h-[480px] flex flex-col overflow-hidden shadow-sm md:shadow-2xl border border-gray-100 group transition-transform hover:-translate-y-1 duration-300">
                  
                  {/* 1. Visual Area */}
                  <div className="h-[100px] md:h-[220px] w-full border-b border-gray-100 overflow-hidden relative bg-gray-50">
                    {/* Badge */}
                    {service.badge && (
                      <div className={`absolute top-2 right-2 md:top-4 md:right-4 px-1.5 py-0.5 md:px-3 md:py-1 rounded-full text-[7px] md:text-[10px] font-bold uppercase tracking-wider z-10 ${service.badgeColor}`}>
                        {service.badge}
                      </div>
                    )}
                    {/* Render Visual - Scaled for mobile */}
                    <div className="w-full h-full transform scale-[0.6] md:scale-100 origin-center">
                        <service.renderVisual />
                    </div>
                  </div>

                  {/* 2. Content Area */}
                  <div className="p-3 md:p-8 flex flex-col flex-grow bg-white relative">
                    <h3 className="text-xs md:text-2xl font-bold text-gray-900 mb-1 md:mb-4 leading-tight truncate md:whitespace-normal">{service.title}</h3>
                    <p className="text-gray-500 text-[9px] md:text-base leading-snug flex-grow line-clamp-3 md:line-clamp-none">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Indicators */}
          <div className="flex justify-center mt-6 md:mt-12 gap-2">
             {Array.from({ length: totalPages }).map((_, idx) => (
               <div 
                 key={idx} 
                 className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                   Math.floor(startIndex / itemsPerPage) === idx ? 'w-4 md:w-8 bg-gray-900' : 'w-1.5 md:w-2 bg-gray-300 hover:bg-gray-400'
                 }`}
                 onClick={() => setStartIndex(idx * itemsPerPage)}
               />
             ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        @keyframes chatLoop1 {
          0% { opacity: 0; transform: translateY(10px); }
          10% { opacity: 1; transform: translateY(0); }
          80% { opacity: 1; transform: translateY(0); }
          90% { opacity: 0; transform: translateY(-5px); }
          100% { opacity: 0; transform: translateY(-5px); }
        }
        @keyframes chatLoop2 {
          0% { opacity: 0; transform: translateY(10px); }
          30% { opacity: 0; transform: translateY(10px); }
          40% { opacity: 1; transform: translateY(0); }
          80% { opacity: 1; transform: translateY(0); }
          90% { opacity: 0; transform: translateY(-5px); }
          100% { opacity: 0; transform: translateY(-5px); }
        }
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(10px); }
          20% { opacity: 1; transform: translateY(0); }
          80% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10px); }
        }
        @keyframes flyPlane {
          0% { transform: translate(0, 0) rotate(45deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate(100px, -100px) rotate(45deg); opacity: 0; }
        }
        @keyframes growBar {
          from { height: 0; }
        }
        @keyframes slideRightFade {
          0% { opacity: 0; transform: translateX(-10px) translateY(-50%); }
          20% { opacity: 1; transform: translateX(0) translateY(-50%); }
          80% { opacity: 1; transform: translateX(0) translateY(-50%); }
          100% { opacity: 0; transform: translateX(10px) translateY(-50%); }
        }
        @keyframes particleFly {
           0% { transform: translate(0,0); opacity: 1; }
           100% { transform: translate(40px, 20px); opacity: 0; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Services;
