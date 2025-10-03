import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(true);
  const [shouldBounce, setShouldBounce] = useState(false);

  useEffect(() => {
    // Bounce animation every 15 seconds
    const bounceInterval = setInterval(() => {
      setShouldBounce(true);
      setTimeout(() => setShouldBounce(false), 1000);
    }, 15000);

    // Show/hide based on scroll
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsVisible(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(bounceInterval);
    };
  }, []);

  const handleClick = () => {
    const message = encodeURIComponent('Olá! Vim da landing page da Liba Express. Gostaria de mais informações sobre os serviços.');
    const whatsappUrl = `https://wa.me/5511954154054?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="relative group">
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-gray-900 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap shadow-lg">
            Fale conosco agora!
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleClick}
          className={`bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 
                     text-white p-4 rounded-full shadow-2xl hover:shadow-3xl
                     transform hover:scale-110 transition-all duration-300
                     flex items-center space-x-3 group-hover:pr-6
                     ${shouldBounce ? 'animate-bounce' : ''}`}
        >
          <MessageCircle className="w-8 h-8 flex-shrink-0" />
          
          {/* Phone number - shows on hover */}
          <span className="text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 whitespace-nowrap overflow-hidden max-w-0 group-hover:max-w-xs">
            (11) 95415-4054
          </span>
        </button>

        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30 pointer-events-none"></div>
      </div>
    </div>
  );
}