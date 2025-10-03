import React, { useState, useEffect } from 'react';
import { Gift, Clock, Users, ArrowRight } from 'lucide-react';

interface UrgencySectionProps {
  onOpenPopup: () => void;
}

export default function UrgencySection({ onOpenPopup }: UrgencySectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 12
  });
  const [remainingSlots, setRemainingSlots] = useState(23);

  useEffect(() => {
    // Initialize with random remaining slots between 15-35
    const randomSlots = Math.floor(Math.random() * 20) + 15;
    setRemainingSlots(randomSlots);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
              // Reset to 24 hours at midnight
              hours = 23;
              minutes = 59;
              seconds = 59;
            }
          }
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    // Decrease slots randomly
    const slotTimer = setInterval(() => {
      setRemainingSlots(prev => Math.max(10, prev - Math.floor(Math.random() * 2)));
    }, 30000);

    return () => {
      clearInterval(timer);
      clearInterval(slotTimer);
    };
  }, []);

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-[#0066FF] via-[#0052CC] to-[#00031c] text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/30 to-purple-600/30 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-4 h-4 bg-blue-300/30 rounded-full animate-ping"></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-purple-300/30 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-green-300/30 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center">
          {/* Gift Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full mb-6 md:mb-8 animate-bounce">
            <Gift className="w-8 h-8 md:w-10 md:h-10 text-green-300" />
          </div>

          {/* Main Headline */}
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 animate-pulse">
            🎁 DESCONTO ESPECIAL - APENAS HOJE!
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 max-w-4xl mx-auto leading-relaxed px-4">
            Você chegou no momento certo! Os primeiros <strong>50 cadastros de hoje</strong> ganham 
            <span className="text-green-300 font-bold"> 10% OFF</span> no primeiro serviço.
          </p>

          {/* Remaining Slots */}
          <div className="mb-6 md:mb-8">
            <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
              <Users className="w-5 h-5 md:w-6 md:h-6 text-green-300" />
              <span className="text-base md:text-lg font-bold">
                Restam apenas <span className="text-green-300 text-xl md:text-2xl animate-pulse">{remainingSlots}</span> vagas!
              </span>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="mb-8 md:mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Clock className="w-5 h-5 md:w-6 md:h-6 text-green-300" />
              <span className="text-base md:text-lg font-semibold">Oferta expira em:</span>
            </div>
            
            <div className="flex justify-center space-x-4">
              {Object.entries(timeLeft).map(([unit, value], index) => (
                <div key={unit} className="text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 md:p-4 min-w-[60px] md:min-w-[80px] border border-white/30">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-green-300 animate-pulse">
                      {value.toString().padStart(2, '0')}
                    </div>
                    <div className="text-xs md:text-sm uppercase tracking-wider mt-1">
                      {unit === 'hours' ? 'Horas' : unit === 'minutes' ? 'Min' : 'Seg'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={onOpenPopup}
            className="group bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 
                     text-white font-bold text-lg md:text-xl lg:text-2xl px-8 md:px-12 py-4 md:py-6 rounded-full shadow-2xl 
                     transform hover:scale-110 transition-all duration-300 
                     animate-bounce-slow inline-flex items-center space-x-4"
          >
            <span>GARANTIR MEU DESCONTO AGORA!</span>
            <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform" />
          </button>

          {/* Urgency Text */}
          <p className="mt-4 md:mt-6 text-green-300 font-bold text-base md:text-lg animate-pulse">
            🔥 Não perca! Esta oferta não será repetida hoje!
          </p>
        </div>
      </div>
    </section>
  );
}