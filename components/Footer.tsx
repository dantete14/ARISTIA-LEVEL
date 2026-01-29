import React from 'react';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';

interface FooterProps {
  onContactClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  return (
    <footer className="bg-black py-16 border-t border-white/10 text-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Columna 1: Marca */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-start gap-6">
            <div className="text-white font-bold text-2xl tracking-wider">ARISTEIA LEVEL</div>
          </div>
          
          {/* Columna 2: Países */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Países</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                Chile
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                Argentina
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                España
              </li>
            </ul>
          </div>
          
          {/* Columna 3: Nuestras Redes */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Nuestras Redes</h4>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-12 h-12 bg-[#111] border border-white/10 rounded-full flex items-center justify-center group hover:bg-white hover:border-white transition-all duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-6 h-6 text-gray-400 group-hover:text-pink-600 transition-colors" />
              </a>
              <a 
                href="#" 
                className="w-12 h-12 bg-[#111] border border-white/10 rounded-full flex items-center justify-center group hover:bg-white hover:border-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-6 h-6 text-gray-400 group-hover:text-green-600 transition-colors" />
              </a>
            </div>
          </div>
          
          {/* Columna 4: Contacto */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Contacto</h4>
            <button 
              onClick={onContactClick}
              className="text-white border border-white/20 px-8 py-3 hover:bg-white hover:text-black transition-all duration-300 rounded-sm w-full md:w-auto font-bold uppercase tracking-widest text-xs"
            >
              Contáctanos
            </button>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs">© 2025 Aristeia Level SpA. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;