import React from 'react';
import { Reveal } from './ui/Reveal';
import { 
  WhatsAppIcon, HubSpotIcon, SalesforceIcon, GoogleIcon, 
  NotionIcon, ShopifyIcon, OpenAIIcon, AnthropicIcon, 
  FacebookIcon, SlackIcon, InstagramIcon, LinkedInIcon 
} from './BrandIcons';

const integrations = [
  { name: 'WhatsApp', Icon: WhatsAppIcon },
  { name: 'HubSpot', Icon: HubSpotIcon },
  { name: 'Salesforce', Icon: SalesforceIcon },
  { name: 'Google', Icon: GoogleIcon },
  { name: 'Notion', Icon: NotionIcon },
  { name: 'Shopify', Icon: ShopifyIcon },
  { name: 'OpenAI', Icon: OpenAIIcon },
  { name: 'Anthropic', Icon: AnthropicIcon },
  { name: 'Meta', Icon: FacebookIcon },
  { name: 'Slack', Icon: SlackIcon },
  { name: 'Instagram', Icon: InstagramIcon },
  { name: 'LinkedIn', Icon: LinkedInIcon },
];

const Integrations: React.FC = () => {
  return (
    <section id="integraciones" className="py-12 md:py-20 overflow-hidden relative">
       {/* Background Grid explicitly visible */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern-light opacity-60 pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-8 md:mb-12 text-center relative z-10">
        <Reveal>
          <p className="text-xs md:text-lg text-black font-semibold tracking-wide uppercase">Nos integramos nativamente con tu stack actual</p>
        </Reveal>
      </div>

      {/* Marquee Container - Removed solid backgrounds to show grid */}
      <div className="relative flex overflow-x-hidden group py-4 md:py-8 relative z-10">
        {/* Infinite Scroll Animation */}
        <div className="animate-marquee whitespace-nowrap flex space-x-12 md:space-x-24 px-4 items-center">
          {integrations.concat(integrations).map((item, index) => (
            <div key={index} className="flex items-center gap-2 md:gap-3 group/icon cursor-default transition-transform hover:scale-105 duration-300">
              {/* Icon in full color - No grayscale */}
              <div className="w-10 h-10 md:w-14 md:h-14 bg-white border border-gray-100 rounded-xl md:rounded-2xl flex items-center justify-center shadow-sm">
                 <item.Icon className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <span className="text-sm md:text-xl font-bold text-gray-900">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Integrations;