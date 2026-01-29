import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Soluciones', href: '#servicios' },
    { name: 'Casos de éxito', href: '#casos-de-exito' },
    { name: '¿Por qué nosotros?', href: '#nosotros' },
    { name: 'Framework', href: '#proceso' },
    { name: 'Precios', href: '#pricing' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 100; // Ajuste para el header fijo
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo - Minimalist Typography Only */}
        <div 
          className="cursor-pointer flex items-center gap-2 group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          {/* Text Container - Perfectly Balanced */}
          <div className="flex items-center tracking-tight leading-none text-white">
            <span className="font-bold text-xl md:text-2xl tracking-tighter">ARISTEIA</span>
            <span className="font-light text-xl md:text-2xl tracking-[0.2em] text-gray-300 group-hover:text-white transition-colors ml-2">LEVEL</span>
          </div>
        </div>

        {/* Desktop Links - Minimalist Uppercase */}
        <div className="hidden lg:flex items-center space-x-8 xl:space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-gray-400 hover:text-white transition-all duration-300 text-[11px] uppercase tracking-[0.2em] font-medium hover:tracking-[0.25em]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button - High Contrast */}
        <div className="hidden md:block">
          <button 
            onClick={onContactClick}
            className="px-6 py-2.5 bg-white text-black hover:bg-gray-200 transition-all duration-300 rounded-sm font-bold text-xs tracking-widest uppercase hover:scale-105 active:scale-95"
          >
            Contactanos
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden text-white cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-8 flex flex-col space-y-6 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-gray-300 hover:text-white text-sm uppercase tracking-widest font-medium border-b border-white/5 pb-2"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              setIsMobileMenuOpen(false);
              onContactClick();
            }}
            className="w-full py-4 bg-white text-black font-bold text-xs tracking-widest uppercase mt-4"
          >
            Contactanos
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;