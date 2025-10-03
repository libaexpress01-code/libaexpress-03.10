import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-[#00031c] text-white py-3 relative z-20 border-b border-[#0052CC]/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          {/* Logo */}
          <div className="flex items-center space-x-3 mb-2 md:mb-0">
            <img 
              src="https://i.ibb.co/gMvfskDn/Design-sem-nome-5-5.png" 
              alt="Liba Express" 
              className="h-10 w-auto"
            />
          </div>
          
          {/* Contact Info */}
          <div className="flex flex-col lg:flex-row items-center space-y-1 lg:space-y-0 lg:space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>(11) 95415-4054</span>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Rua Santa Ifigênia, 51 - Loja 02</span>
            </div>
            <div className="hidden lg:flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Seg-Sex: 9h às 18h | Sáb: 9h às 15h</span>
            </div>
            
            {/* Trust Badge */}
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="font-medium">Loja Física Verificada</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}