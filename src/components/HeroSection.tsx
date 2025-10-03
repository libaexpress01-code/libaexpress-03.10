import React, { useState, useEffect } from 'react';
import { Zap, Shield, Gift, ArrowRight } from 'lucide-react';
import Header from './Header';

interface HeroSectionProps {
  onOpenPopup: () => void;
}

export default function HeroSection({ onOpenPopup }: HeroSectionProps) {
  const [displayText, setDisplayText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = 'CELULAR CONSERTADO EM 30 MIN';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <Header />
      <section className="min-h-screen bg-gradient-to-br from-[#0066FF] via-[#0052CC] to-[#00031c] text-white relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://i.ibb.co/YTQGPVKN/Liba-Express-Atendimento-e-Sorrisos.png" 
            alt="Liba Express Atendimento" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/80"></div>
        </div>

        <div className="container mx-auto px-4 py-8 relative z-10 min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
            {/* Text Content */}
            <div className="space-y-8">
              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight drop-shadow-lg">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </h1>
                
                <div className={`text-lg md:text-xl lg:text-2xl font-semibold text-[#00C851] transition-all duration-1000 drop-shadow-md ${
                  isTypingComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  + GARANTIA DE 120 DIAS + PELÍCULA GRÁTIS
                </div>
              </div>

              {/* Subtitle */}
              <div className={`text-base md:text-lg lg:text-xl text-blue-100 transition-all duration-1000 delay-500 drop-shadow-md ${
                isTypingComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                Na Liba Express você não espera. Reparos rápidos, preço justo e a maior garantia da Santa Ifigênia. 
                Também vendemos iPhones e Xiaomi originais com 90 dias de garantia.
              </div>

              {/* Key Features Icons */}
              <div className={`flex flex-wrap gap-4 md:gap-6 transition-all duration-1000 delay-700 ${
                isTypingComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <div className="flex items-center space-x-2 animate-bounce-subtle bg-white/10 backdrop-blur-sm rounded-full px-3 md:px-4 py-2">
                  <Zap className="w-6 h-6 md:w-8 md:h-8 text-[#00C851]" />
                  <span className="text-xs md:text-sm font-medium">30 Minutos</span>
                </div>
                <div className="flex items-center space-x-2 animate-bounce-subtle bg-white/10 backdrop-blur-sm rounded-full px-3 md:px-4 py-2" style={{ animationDelay: '0.2s' }}>
                  <Shield className="w-6 h-6 md:w-8 md:h-8 text-[#00C851]" />
                  <span className="text-xs md:text-sm font-medium">120 Dias Garantia</span>
                </div>
                <div className="flex items-center space-x-2 animate-bounce-subtle bg-white/10 backdrop-blur-sm rounded-full px-3 md:px-4 py-2" style={{ animationDelay: '0.4s' }}>
                  <Gift className="w-6 h-6 md:w-8 md:h-8 text-[#00C851]" />
                  <span className="text-xs md:text-sm font-medium">Película Grátis</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className={`transition-all duration-1000 delay-1000 ${
                isTypingComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <button
                  onClick={onOpenPopup}
                  className="group bg-gradient-to-r from-[#00C851] to-[#00A845] hover:from-[#00A845] hover:to-[#008F39] 
                           text-white font-bold text-base md:text-lg lg:text-xl px-6 md:px-8 py-3 md:py-4 rounded-full shadow-2xl 
                           transform hover:scale-105 transition-all duration-300 
                           animate-pulse-slow inline-flex items-center space-x-3"
                >
                  <span>GANHE 10% OFF NO SEU PRIMEIRO REPARO</span>
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[#FF6F00] font-bold mt-3 animate-pulse drop-shadow-md text-sm md:text-base">
                  🚨 Oferta válida apenas hoje!
                </p>
              </div>
            </div>

            {/* Hero Cards */}
            <div className={`hidden lg:block transition-all duration-1000 delay-300 ${
              isTypingComplete ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow-2xl">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-[#0066FF] rounded-full flex items-center justify-center">
                          <Zap className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-bold text-lg">Reparo Rápido</h3>
                          <p className="text-gray-600">Em até 30 minutos</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-2xl p-6 shadow-2xl">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-[#00C851] rounded-full flex items-center justify-center">
                          <Shield className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-gray-900 font-bold text-lg">Garantia Única</h3>
                          <p className="text-gray-600">120 dias de proteção</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>
    </>
  );
}