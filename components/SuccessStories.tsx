import React, { useState } from 'react';
import { Play, Mic, Camera, Paperclip, Plus, ChevronLeft, ChevronRight, Zap, BarChart3, Users, PieChart, ArrowUpRight, Search, Bell, Menu } from 'lucide-react';
import { Reveal } from './ui/Reveal';

interface ChatMessage {
  type: 'text' | 'image-card' | 'property-card' | 'action-card';
  sender: 'bot' | 'user';
  content?: string;
  time: string;
  cardData?: {
    image?: boolean;
    title?: string;
    price?: string;
    details?: string;
    highlight?: string;
    address?: string;
    id?: string;
    buttonText?: string;
    subtext?: string;
  };
}

interface Story {
  id: number;
  badge: string;
  title: string;
  description: string;
  beforeText: string;
  nowText: string;
  resultTitle: string;
  testimonial: string;
  clientName: string;
  clientHandle: string;
  hasInfoBox: boolean;
  layoutType: 'standard' | 'full-width'; // Controls layout structure
  visualType?: 'mobile' | 'desktop'; // Controls the mockup style in standard layout
  iframeUrl?: string; // For full-width web apps
  displayUrl?: string; // URL displayed in the address bar
  iframeZoom?: number; // Percentage scale for the iframe content
  chatMessages: ChatMessage[];
}

const stories: Story[] = [
  {
    id: 1,
    badge: "Así recuperamos tus ventas",
    title: "Así recuperamos tus ventas - Carrito abandonado",
    description: "Mira en tiempo real cómo opera nuestro sistema de automatización y recupera carritos abandonados y los convierte en ventas completadas.",
    beforeText: "VitalHabits solía llamar manualmente a sus carritos abandonados, perdiendo mucho tiempo y teniendo que generar códigos de descuento individuales para cada cliente que fuera a contestar—algo extremadamente demandante.",
    nowText: "El sistema implementado detecta automáticamente cuando un cliente se va sin comprar y le envía un mensaje personalizado por WhatsApp con un descuento exclusivo. El link lo lleva directo a su checkout abandonado con todos los artículos y el descuento ya aplicado—solo llegar y comprar. VitalHabits ya no tiene que hacer nada manualmente.",
    resultTitle: "Tras haber convertido carritos abandonados en ingresos.",
    testimonial: "“Antes llamábamos uno por uno a cada carrito abandonado. Ahora el sistema recupera al menos el 20% de ventas perdidas mientras nosotros nos enfocamos en crecer. El ROI llegó rápido, pero el tiempo recuperado no tiene precio.”",
    clientName: "VitalHabits, Cliente E-commerce",
    clientHandle: "@vitalhabits.cl",
    hasInfoBox: true,
    layoutType: 'standard',
    visualType: 'mobile',
    chatMessages: [
      { type: 'text', sender: 'bot', content: 'Esta empresa usa un servicio seguro de Meta para administrar este chat. Toca para obtener más información.', time: '' },
      { 
        type: 'image-card', 
        sender: 'bot', 
        time: '15:48',
        cardData: {
            title: "¡Hola Jorge 👋! Tienes 10% OFF 🎁",
            details: "las próximas 24 horas si compras tu carrito abandonado con Lentes de Sueño (x1) en el enlace de abajo 👇. O bien, puedes armar otro carrito y comprar usando el código VITH177A generado solo para ti en nuestra tienda online",
            image: true
        }
      }
    ]
  },
  {
    id: 2,
    badge: "Búsqueda Inteligente",
    title: "Automatización de Búsqueda Inmobiliaria",
    description: "Descubre cómo nuestros agentes de IA entienden lenguaje natural para encontrar la propiedad perfecta en segundos, eliminando la búsqueda manual.",
    beforeText: "L´agencia Real Estate solía demorarse de maneras variables para lograr encontrar la propiedad indicada para el cliente. Pero uno de los puntos más importantes es que debían estar con el computador de la oficina a mano y buscar en una base de datos inmensa la propiedad óptima para el cliente.",
    nowText: "El sistema implementado permite detectar automáticamente cual es la propiedad óptima para el cliente, solo se necesita describir que es lo que se busca y entregara las opciones pertinentes - Ahora es solo mandar un audio o texto via WhatsApp y se encontrara la propiedad en segundos, permitiéndose hacerlo en cualquier lugar y momento.",
    resultTitle: "Tras haber convertido la búsqueda manual en automática.",
    testimonial: "“Antes debíamos estar en la oficina, con el computador o estar harto tiempo buscando la propiedad optima. Ahora tenemos tiempo de sobra y nos podemos dedicar a buscar ventas y tener más tiempo en terreno para mostrar las propiedades.”",
    clientName: "L´agencia Real State, Agencia inmobiliaria",
    clientHandle: "@lagencia.re",
    hasInfoBox: false,
    layoutType: 'standard',
    visualType: 'mobile',
    chatMessages: [
       { type: 'text', sender: 'bot', content: '¡Hola! Soy tu agente inmobiliario de L´Agencia Real Estate. Estoy aquí para ayudarte a encontrar la propiedad que mejor se adapte a lo que buscas. ¿En qué puedo ayudarte hoy?', time: '17:27' },
       { type: 'text', sender: 'user', content: 'Estoy buscando una propiedad para un cliente', time: '17:27' },
       { type: 'text', sender: 'bot', content: 'Perfecto, para poder ayudarte mejor, ¿podrías darme más detalles sobre la propiedad que buscas? Por ejemplo, tipo de propiedad, ubicación, número de piezas, presupuesto, o cualquier otra característica que consideres importante.', time: '17:27' },
       { type: 'text', sender: 'user', content: 'Necesito una propiedad para un cliente en las condes, debe tener más de 140m2, mínimo 3 piezas, ya que esta con la familia, 3 baños, estacionamiento, piscina, el cliente cuenta con un presupuesto de 10000UF, Tienes alguna propiedad que calce?', time: '17:27' },
       { 
         type: 'property-card', 
         sender: 'bot', 
         time: '17:27',
         cardData: {
            title: "Depto en Vasco de Gama, Las Condes",
            price: "9.800 UF",
            details: "155m² | 🛏 4 Dorm | 🛁 3 Baños",
            highlight: "Gran terraza, piso bajo, Dormitorio de servicio. Barrio residencial, excelente conectividad, potencial de remodelación, cercano a colegios.",
            address: "Vasco de Gama con Sebastian Elcano, Las Condes",
            id: "PROP-006"
         }
       }
    ]
  },
  {
    id: 3,
    badge: "Digitalización de Procesos",
    title: "Digitalización de Reportes en Terreno",
    description: "Optimización del flujo de trabajo en terreno mediante la digitalización de planillas y sincronización automática de datos.",
    beforeText: "<i>\"Empresa anónima\"</i> solía rellenar todas las planillas de repuestos, insumos y maquinarias a mano, lo cual demandaba tiempo, creaba errores de digitación y se complicaba en caso de cualquier emergencia, ya que se debía realizar todo en un punto especifico.",
    nowText: "El trabajador solicita a un Agente de IA la planilla por mensaje de texto o voz, luego solo debe rellenar la planilla enviada con un template nativo y luego la información rellenada se traspasa a un excel, creándose un reporte para la empresa. Minimizando los tiempos de relleno de planillas, creación de informes y disminuyendo errores de digitación.",
    resultTitle: "Tras haber convertido los procesos manuales a automáticos.",
    testimonial: "“Antes los operadores debían rellenar las planillas a mano en puntos específicos y luego traspasando la información a excel, ahora solo escriben en el teléfono lo que usaron y tenemos toda la información al instante, pudiendo ocupar el tiempo en otras cosas”.",
    clientName: "\"Empresa anonima\", Empresa de ganadería y agropecuaria",
    clientHandle: "@empresa_anonima",
    hasInfoBox: false,
    layoutType: 'standard',
    visualType: 'mobile',
    chatMessages: [
      { type: 'text', sender: 'bot', content: 'Esta empresa usa un servicio seguro de Meta para administrar este chat. Toca para obtener más información.', time: '' },
      { type: 'text', sender: 'user', content: 'Hola!', time: '12:25' },
      { type: 'text', sender: 'bot', content: 'Hola caballero, buenos días. Aquí estoy atento por si necesita anotar algún equipo o repuesto. ¿Le paso la planilla?', time: '12:25' },
      { type: 'text', sender: 'user', content: 'Si porfavor! La necesito', time: '12:25' },
      { type: 'text', sender: 'bot', content: 'Al tiro caballero, aquí le dejo el botón para que anote.', time: '12:25' },
      { 
        type: 'action-card', 
        sender: 'bot', 
        time: '12:25',
        cardData: {
            title: "Rellena tu reporte aqui!",
            subtext: "Hazlo con cuidado",
            buttonText: "Abrir Planilla"
        }
      }
    ]
  },
  {
    id: 4,
    badge: "Plataformas Web a Medida",
    title: "Sistemas de Gestión Personalizados",
    description: "Te escuchamos, Entendemos que es lo que buscas, lo que quieres, tus ideales y luego creamos una aplicación o página web que aparte de funcionar perfectamente transmite tus visiones y lo que buscas al pie de la letra",
    beforeText: "",
    nowText: "",
    resultTitle: "",
    testimonial: "",
    clientName: "Cliente Web App",
    clientHandle: "@webapp",
    hasInfoBox: false,
    layoutType: 'full-width',
    iframeUrl: "https://polisher-liard.vercel.app/",
    displayUrl: "https://Polisher-Taller.com",
    iframeZoom: 75,
    chatMessages: []
  }
];

const SuccessStories: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  return (
    <section id="casos-de-exito" className="py-8 md:py-24 relative overflow-hidden text-black scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        
        {/* Main Section Header */}
        <div className="text-center mb-6 md:mb-12">
            <Reveal>
              <h2 className="text-2xl md:text-5xl font-bold text-gray-900 mb-2 md:mb-6 tracking-tight">Algunos casos de éxito</h2>
            </Reveal>
        </div>

        {/* Carousel Container */}
        <div className="relative">
            
            {/* Navigation Arrows */}
            <button 
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-30 -ml-2 md:-ml-12 bg-white/80 md:bg-white border border-gray-200 p-1.5 md:p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
            >
                <ChevronLeft className="w-4 h-4 md:w-6 md:h-6 text-gray-700" />
            </button>
            <button 
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-30 -mr-2 md:-mr-12 bg-white/80 md:bg-white border border-gray-200 p-1.5 md:p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
            >
                <ChevronRight className="w-4 h-4 md:w-6 md:h-6 text-gray-700" />
            </button>

            {/* Sliding Wrapper */}
            <div className="overflow-hidden">
                <div 
                    className="flex transition-transform duration-700 ease-in-out will-change-transform"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {stories.map((story) => (
                        <div key={story.id} className="w-full flex-shrink-0 px-1">
                            {/* Inner Content Grid */}
                            <div className="flex flex-col items-center mb-4 md:mb-8">
                                <Reveal key={`header-${story.id}`}>
                                    <div className="flex flex-col items-center">
                                        <div className="inline-flex items-center gap-2 px-2 py-1 md:px-4 md:py-1.5 rounded-full border border-gray-200 bg-white shadow-sm mb-2 md:mb-6">
                                            <Zap className="w-3 h-3 md:w-4 md:h-4 text-gray-500" />
                                            <span className="text-[10px] md:text-sm font-medium text-gray-700">{story.badge}</span>
                                        </div>
                                        <p className="text-gray-700 text-xs md:text-lg max-w-3xl text-center leading-relaxed font-medium px-2">
                                            {story.description}
                                        </p>
                                    </div>
                                </Reveal>
                            </div>

                            {story.layoutType === 'full-width' ? (
                                // --- FULL WIDTH MAC BROWSER LAYOUT (Story 4) ---
                                <div className="w-full flex justify-center pb-8 px-0 md:px-12">
                                    <Reveal className="w-full max-w-5xl">
                                        {/* SCALED DOWN CONTAINER FOR MOBILE */}
                                        <div className="origin-top transform scale-[0.7] md:scale-100 -mb-[100px] md:mb-0">
                                            <div className="w-full h-[800px] md:h-[600px] bg-[#111] rounded-xl border border-gray-800 shadow-2xl overflow-hidden flex flex-col">
                                                {/* Browser Header */}
                                                <div className="h-8 md:h-10 bg-[#111] flex items-center px-2 md:px-4 gap-2 md:gap-4 border-b border-gray-800 shrink-0">
                                                    <div className="flex gap-1.5 md:gap-2">
                                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]"></div>
                                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]"></div>
                                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]"></div>
                                                    </div>
                                                    <div className="flex-1 flex justify-center">
                                                        <div className="bg-[#1f1f1f] text-gray-400 text-[10px] md:text-xs px-2 md:px-4 py-0.5 md:py-1 rounded-md w-full max-w-md text-center flex items-center justify-center gap-2 font-mono truncate">
                                                            <span className="text-gray-600">🔒</span>
                                                            {story.displayUrl || story.iframeUrl || "https://..."}
                                                        </div>
                                                    </div>
                                                    <div className="w-8 md:w-12"></div>
                                                </div>

                                                {/* Browser Content (Iframe) */}
                                                <div className="flex-1 w-full bg-white relative overflow-hidden">
                                                    {/* Mobile Iframe: Native sizing, no zoom */}
                                                    <iframe 
                                                        src={story.iframeUrl} 
                                                        className="border-none w-full h-full md:hidden"
                                                        title="App Preview Mobile"
                                                        loading="lazy"
                                                    ></iframe>
                                                    
                                                    {/* Desktop Iframe: With Zoom Scaling */}
                                                    <iframe 
                                                        src={story.iframeUrl} 
                                                        className="border-none hidden md:block"
                                                        style={story.iframeZoom ? {
                                                            width: `${10000 / story.iframeZoom}%`,
                                                            height: `${10000 / story.iframeZoom}%`,
                                                            transform: `scale(${story.iframeZoom / 100})`,
                                                            transformOrigin: '0 0'
                                                        } : { width: '100%', height: '100%' }}
                                                        title="App Preview Desktop"
                                                        loading="lazy"
                                                    ></iframe>
                                                </div>
                                            </div>
                                        </div>
                                    </Reveal>
                                </div>
                            ) : (
                                // --- STANDARD LAYOUT (Stories 1, 2, 3) ---
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-24 items-start">
                                    {/* LEFT COLUMN: Text Content */}
                                    <div className="flex flex-col gap-3 md:gap-8 order-2 lg:order-1 px-1">
                                        <div className="grid grid-cols-2 gap-2 md:block md:space-y-8">
                                            {/* Antes Box */}
                                            <div className="bg-red-50/80 border border-red-100 rounded-xl md:rounded-2xl p-3 md:p-6 backdrop-blur-sm">
                                                <div className="flex items-center gap-1.5 mb-1.5 md:mb-3">
                                                    <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-red-500"></div>
                                                    <span className="font-bold text-red-900 text-[10px] md:text-base">Antes</span>
                                                </div>
                                                <p className="text-gray-800 text-[9px] md:text-base leading-tight md:leading-relaxed">
                                                    <span dangerouslySetInnerHTML={{ __html: story.beforeText }} />
                                                </p>
                                            </div>

                                            {/* Ahora Box */}
                                            <div className="bg-green-50/80 border border-green-100 rounded-xl md:rounded-2xl p-3 md:p-6 backdrop-blur-sm">
                                                <div className="flex items-center gap-1.5 mb-1.5 md:mb-3">
                                                    <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-green-500"></div>
                                                    <span className="font-bold text-green-900 text-[10px] md:text-base">Ahora</span>
                                                </div>
                                                <p className="text-gray-800 text-[9px] md:text-base leading-tight md:leading-relaxed">
                                                    <span dangerouslySetInnerHTML={{ __html: story.nowText.replace(/(VitalHabits ya no tiene que hacer nada manualmente|Ahora es solo mandar un audio o texto)/g, '<b>$1</b>') }} />
                                                </p>
                                            </div>
                                        </div>

                                        {/* Testimonial */}
                                        <div className="mb-1 md:mb-4">
                                            <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-1 md:mb-4">{story.resultTitle}</h3>
                                            <div className="bg-gray-50/80 p-3 md:p-6 rounded-xl md:rounded-2xl border-l-2 md:border-l-4 border-gray-900 backdrop-blur-sm">
                                                <p className="text-gray-800 italic mb-1 md:mb-4 text-[10px] md:text-base leading-tight md:leading-relaxed">
                                                    {story.testimonial}
                                                </p>
                                                <div className="flex items-center gap-2 text-[9px] md:text-sm font-medium text-gray-900">
                                                    <span>— {story.clientName}</span>
                                                    <span className="text-gray-300">|</span>
                                                    <span className="text-pink-600">{story.clientHandle}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* RIGHT COLUMN: Phone Mockup */}
                                    <div className="flex flex-col items-center justify-center h-full order-1 lg:order-2">
                                        {/* SCALED DOWN PHONE FOR MOBILE */}
                                        <div className="origin-center transform scale-[0.75] md:scale-100 -my-10 md:my-0">
                                            <div className="relative w-[280px] md:w-[300px] h-[550px] md:h-[600px] bg-gray-900 rounded-[2.5rem] md:rounded-[3rem] border-[6px] md:border-8 border-gray-900 shadow-2xl overflow-hidden">
                                                {/* Phone Notch */}
                                                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 md:h-6 w-28 md:w-32 bg-gray-900 rounded-b-xl z-20 flex justify-center items-center gap-2">
                                                    <div className="w-12 md:w-16 h-3 md:h-4 bg-black rounded-full mt-1"></div>
                                                </div>

                                                {/* Status Bar Fake */}
                                                <div className="bg-[#f0f2f5] h-10 md:h-12 w-full pt-2 px-6 flex justify-between items-center text-[10px] text-black font-semibold z-10 relative">
                                                    <span>9:41</span>
                                                    <div className="flex gap-1">
                                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-black rounded-full"></div>
                                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-black rounded-full"></div>
                                                    </div>
                                                </div>

                                                {/* Chat Interface */}
                                                <div className="w-full h-full bg-[#efeae2] relative flex flex-col">
                                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4a4a4a 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                                                    
                                                    {/* Top Bar */}
                                                    <div className="h-12 md:h-14 bg-[#f0f2f5] flex items-center px-4 gap-3 border-b border-gray-300 z-10 shrink-0">
                                                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center text-white font-bold text-[10px] md:text-xs">
                                                            {story.id === 1 ? 'VH' : (story.id === 2 ? 'LR' : 'EA')}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-[10px] md:text-xs font-bold text-black">
                                                                {story.id === 1 ? 'VitalHabits' : (story.id === 2 ? 'L´Agencia Real Estate' : 'Empresa Anonima')}
                                                            </span>
                                                            <span className="text-[8px] md:text-[10px] text-gray-500">Cuenta de empresa</span>
                                                        </div>
                                                    </div>

                                                    {/* Messages Area */}
                                                    <div className="flex-1 overflow-hidden p-3 flex flex-col relative">
                                                        <div className={`w-full flex flex-col gap-3 pb-10 ${story.id === 3 ? 'animate-[scrollChat_18s_linear_infinite]' : 'animate-[scrollChat_15s_linear_infinite]'}`}>
                                                            {story.chatMessages.map((msg, idx) => (
                                                                <React.Fragment key={idx}>
                                                                    {msg.content?.includes('Esta empresa usa un servicio seguro de Meta') ? (
                                                                        <div className="self-center bg-[#ffeecd] text-[8px] text-gray-600 px-2 py-1 rounded shadow-sm text-center max-w-[90%] mb-2">
                                                                            {msg.content}
                                                                        </div>
                                                                    ) : msg.type === 'text' ? (
                                                                        <div className={`self-${msg.sender === 'user' ? 'end' : 'start'} bg-${msg.sender === 'user' ? '[#d9fdd3]' : 'white'} text-gray-800 text-[10px] px-3 py-2 rounded-lg shadow-sm max-w-[85%] leading-snug`}>
                                                                            {msg.content}
                                                                            <div className="flex justify-end mt-1">
                                                                                <span className="text-[8px] text-gray-400 flex items-center gap-0.5">
                                                                                    {msg.time} {msg.sender === 'user' && <span className="text-blue-500 font-bold">✓✓</span>}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    ) : msg.type === 'action-card' ? (
                                                                        <div className="self-start bg-white rounded-lg rounded-tl-none shadow-sm max-w-[85%] overflow-hidden relative">
                                                                            <div className="p-2 border-b border-gray-100">
                                                                                <p className="text-[11px] font-bold text-gray-900">{msg.cardData?.title}</p>
                                                                                <p className="text-[10px] text-gray-500">{msg.cardData?.subtext}</p>
                                                                            </div>
                                                                            <div className="py-2 flex justify-center bg-gray-50">
                                                                                <span className="text-[#00a884] text-xs font-bold">{msg.cardData?.buttonText}</span>
                                                                            </div>
                                                                            <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-gray-400/50 rounded-full animate-[ping_1s_ease-out_infinite] opacity-0" style={{ animationDelay: '4s', animationIterationCount: 1 }}></div>
                                                                        </div>
                                                                    ) : msg.type === 'image-card' ? (
                                                                        <div className="self-start bg-white rounded-lg rounded-tl-none shadow-sm max-w-[85%] overflow-hidden p-1">
                                                                            <div className="w-full h-28 md:h-32 bg-gray-200 rounded-md mb-2 overflow-hidden relative">
                                                                                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center text-4xl">🕶️</div>
                                                                                <div className="absolute inset-0 bg-red-500 mix-blend-multiply opacity-20"></div>
                                                                            </div>
                                                                            <div className="p-1">
                                                                                <p className="text-[11px] text-gray-800 leading-snug font-bold">{msg.cardData?.title}</p>
                                                                                <p className="text-[10px] text-gray-600 mt-1 leading-snug">{msg.cardData?.details}</p>
                                                                                <div className="flex justify-end mt-1"><span className="text-[9px] text-gray-400">{msg.time}</span></div>
                                                                            </div>
                                                                            <div className="border-t border-gray-100 mt-1 pt-1.5 pb-0.5 text-center">
                                                                                <span className="text-[#00a884] text-xs font-medium flex items-center justify-center gap-1">↗ ¡Compra YA!</span>
                                                                            </div>
                                                                        </div>
                                                                    ) : (
                                                                        <div className="self-start bg-white rounded-lg rounded-tl-none shadow-sm max-w-[90%] overflow-hidden p-2">
                                                                            <p className="text-[11px] font-bold text-gray-900 mb-1">¡Hola! Encontré una propiedad que podría interesarte:</p>
                                                                            <div className="space-y-1 text-[10px] text-gray-700">
                                                                                <p>🏠 <span className="font-bold">{msg.cardData?.title}</span></p>
                                                                                <p>💰 Valor: <span className="font-bold">{msg.cardData?.price}</span></p>
                                                                                <p>📎 {msg.cardData?.details}</p>
                                                                                <p>✨ <span className="font-bold">Lo mejor:</span> {msg.cardData?.highlight}</p>
                                                                                <p>📍 <span className="font-bold">Dirección Ref:</span> {msg.cardData?.address}</p>
                                                                                <p>🔗 ID Ref: {msg.cardData?.id}</p>
                                                                            </div>
                                                                            <div className="mt-2 text-[10px] text-gray-600">Quedo atento a cualquier cosa que necesites!</div>
                                                                            <div className="flex justify-end mt-1"><span className="text-[9px] text-gray-400">{msg.time}</span></div>
                                                                        </div>
                                                                    )}
                                                                </React.Fragment>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Form Overlay for Story 3 */}
                                                    {story.id === 3 && (
                                                        <div className="absolute inset-0 z-20 bg-gray-100 flex flex-col animate-[formSlide_18s_ease-in-out_infinite] translate-y-full">
                                                            <div className="bg-white p-3 md:p-4 pt-10 md:pt-12 pb-2 flex justify-between items-center shadow-sm z-10 shrink-0">
                                                                <span className="text-green-600 text-xs font-medium">Cancelar</span>
                                                                <div className="flex flex-col items-center">
                                                                    <span className="font-bold text-black text-sm">Reporte</span>
                                                                </div>
                                                                <span className="text-green-600 text-xs font-bold">...</span>
                                                            </div>
                                                            <div className="flex-1 overflow-y-auto p-4 bg-[#F2F2F7]">
                                                                <div className="flex items-center gap-2 mb-4">
                                                                    <span className="text-xl">📝</span>
                                                                    <h2 className="text-base font-black text-gray-900 uppercase">REPORTE DE TERRENO</h2>
                                                                </div>
                                                                <div className="bg-white rounded-lg p-3 mb-4 shadow-sm">
                                                                    <p className="text-[10px] font-bold text-gray-900 mb-1">INSTRUCCIONES:</p>
                                                                    <ol className="list-decimal pl-3 text-[10px] text-gray-600 space-y-0.5">
                                                                        <li>Baje hasta su sección (Equipos, Repuestos o Stock).</li>
                                                                        <li>Rellene SOLO esa parte.</li>
                                                                        <li>Presione el botón 'Enviar Reporte' que está AL FINAL DE LA PANTALLA 👇</li>
                                                                    </ol>
                                                                    <div className="mt-2 h-0.5 w-full bg-gray-200"></div>
                                                                </div>
                                                                <div className="flex items-center gap-2 mb-2">
                                                                    <span className="text-xl">🚜</span>
                                                                    <h3 className="text-sm font-black text-gray-900 uppercase">SECCIÓN 1: EQUIPOS</h3>
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <div className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                                                        <span className="text-[11px] font-bold text-gray-900">Fecha Equipo</span>
                                                                        <span className="text-[11px] text-gray-600">29 Ene. 2026</span>
                                                                    </div>
                                                                    <div className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                                                        <div className="flex flex-col">
                                                                            <span className="text-[11px] font-bold text-gray-900">Nombre del</span>
                                                                            <span className="text-[11px] font-bold text-gray-900">Equipo</span>
                                                                        </div>
                                                                        <span className="text-[11px] text-gray-600">Camion trillador B1</span>
                                                                    </div>
                                                                    <div className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                                                        <div className="flex flex-col">
                                                                            <span className="text-[11px] font-bold text-gray-900">KM /</span>
                                                                            <span className="text-[11px] font-bold text-gray-900">Horómetro</span>
                                                                        </div>
                                                                        <span className="text-[11px] text-gray-600">1346</span>
                                                                    </div>
                                                                    <div className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                                                        <div className="flex flex-col">
                                                                            <span className="text-[11px] font-bold text-gray-900">Tipo de</span>
                                                                            <span className="text-[11px] font-bold text-gray-900">Consumo</span>
                                                                        </div>
                                                                        <div className="flex items-center gap-2">
                                                                            <span className="text-[11px] text-gray-600">Nafta</span>
                                                                            <div className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center text-[8px] text-white">x</div>
                                                                        </div>
                                                                    </div>
                                                                    <div className="bg-white p-3 rounded-xl shadow-sm flex justify-between items-center">
                                                                        <span className="text-[11px] font-bold text-gray-900">Litros</span>
                                                                        <span className="text-[11px] text-gray-600">100</span>
                                                                    </div>
                                                                </div>
                                                                <div className="mt-4 pb-4">
                                                                    <button className="w-full bg-[#25D366] text-white text-xs font-bold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
                                                                        <span>✅</span> Enviar Reporte
                                                                    </button>
                                                                </div>
                                                                <div className="mt-2 text-center pb-2">
                                                                    <p className="text-[9px] text-gray-400">Administrado por Aristeia Level. <span className="text-green-600 font-bold">Más información</span></p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Input Area */}
                                                    <div className="bg-[#f0f2f5] p-2 flex items-center gap-2 z-10 shrink-0 mb-4">
                                                        <Plus className="w-5 h-5 text-gray-500" />
                                                        <div className="bg-white rounded-full flex-1 px-3 py-1.5 flex justify-between items-center">
                                                            <div className="w-full h-4 bg-transparent text-gray-400 text-xs flex items-center">Mensaje</div>
                                                            <Paperclip className="w-4 h-4 text-gray-400" />
                                                        </div>
                                                        <Camera className="w-5 h-5 text-gray-500" />
                                                        <Mic className="w-5 h-5 text-gray-500" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scrollChat {
          0% { transform: translateY(20px); opacity: 0; }
          5% { transform: translateY(0); opacity: 1; }
          95% { transform: translateY(-50px); opacity: 1; }
          100% { transform: translateY(-50px); opacity: 0; }
        }
        @keyframes formSlide {
            0% { transform: translateY(100%); opacity: 0; }
            35% { transform: translateY(100%); opacity: 1; } /* Wait for chat to happen */
            40% { transform: translateY(0%); } /* Slide Up */
            85% { transform: translateY(0%); } /* Stay Open */
            90% { transform: translateY(100%); } /* Close */
            100% { transform: translateY(100%); }
        }
        @keyframes growBar {
            from { height: 0%; opacity: 0; }
            to { opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default SuccessStories;