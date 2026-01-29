import React, { useState } from 'react';
import { X, Send, ChevronDown, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const countryCodes = [
  { code: '+56', country: 'CL', flag: '🇨🇱' },
  { code: '+54', country: 'AR', flag: '🇦🇷' },
  { code: '+34', country: 'ES', flag: '🇪🇸' },
  { code: '+52', country: 'MX', flag: '🇲🇽' },
  { code: '+57', country: 'CO', flag: '🇨🇴' },
  { code: '+51', country: 'PE', flag: '🇵🇪' },
  { code: '+1',  country: 'US', flag: '🇺🇸' },
];

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    countryCode: '+56',
    phone: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    // -------------------------------------------------------------------------
    // CONFIGURACIÓN DE EMAILJS
    // Regístrate gratis en https://www.emailjs.com/ para obtener estas credenciales
    // -------------------------------------------------------------------------
    const SERVICE_ID: string = 'service_271h2p9';   // Ej: 'service_xyz'
    const TEMPLATE_ID = 'template_umyiio1'; // Ej: 'template_abc'
    const PUBLIC_KEY = 'f_eSEMnv-JOwksjTV';   // Ej: 'user_123456'

    const templateParams = {
      to_name: 'Equipo Aristeia',
      from_name: `${formData.nombre} ${formData.apellido}`,
      from_email: formData.email,
      phone_number: `${formData.countryCode} ${formData.phone}`,
      message: formData.description,
    };

    // Verificamos si las credenciales son placeholders para no romper la demo
    if (SERVICE_ID === 'TU_SERVICE_ID') {
      console.log("⚠️ MODO DEMO - DATOS CAPTURADOS:", templateParams);
      console.log("Para enviar correos reales, configura las credenciales de EmailJS en components/ContactModal.tsx");
      
      // Simulamos éxito para la experiencia de usuario
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSent(true);
        setTimeout(() => {
          setIsSent(false);
          onClose();
          setFormData({ nombre: '', apellido: '', email: '', countryCode: '+56', phone: '', description: '' });
        }, 2500);
      }, 1500);
      return;
    }

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        onClose();
        setFormData({ nombre: '', apellido: '', email: '', countryCode: '+56', phone: '', description: '' });
      }, 2500);
    } catch (error) {
      console.error('FAILED...', error);
      setErrorMsg("Hubo un error al enviar el mensaje. Por favor intenta nuevamente.");
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-[#121212] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-[#0a0a0a]">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Contáctanos</h3>
            <p className="text-xs text-gray-400 mt-1">Rellena tu información y te contactaremos al instante.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
          {isSent ? (
            <div className="flex flex-col items-center justify-center py-12 text-center animate-fadeIn">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-green-500" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">¡Mensaje Enviado!</h4>
              <p className="text-gray-400 text-sm">Nos pondremos en contacto contigo a la brevedad.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Nombre</label>
                  <input
                    type="text"
                    name="nombre"
                    required
                    value={formData.nombre}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all placeholder-gray-600"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Apellido</label>
                  <input
                    type="text"
                    name="apellido"
                    required
                    value={formData.apellido}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all placeholder-gray-600"
                    placeholder="Tu apellido"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Mail</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all placeholder-gray-600"
                  placeholder="nombre@empresa.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">Número de teléfono</label>
                <div className="flex gap-2">
                  <div className="relative w-28 shrink-0">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="w-full h-full appearance-none bg-[#0a0a0a] border border-white/10 rounded-lg pl-3 pr-8 text-sm text-white focus:outline-none focus:border-white/30 cursor-pointer"
                    >
                      {countryCodes.map((c) => (
                        <option key={c.country} value={c.code}>
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all placeholder-gray-600"
                    placeholder="9 1234 5678"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">¿Qué buscas?</label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all placeholder-gray-600 resize-none"
                  placeholder="Describe brevemente tu proyecto o necesidad..."
                />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-lg text-xs">
                  <AlertCircle className="w-4 h-4" />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black font-bold uppercase tracking-widest text-xs py-3.5 rounded-lg hover:bg-gray-200 transition-all duration-300 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactModal;