import React from 'react';
import { Zap, Shield, Gift } from 'lucide-react';

export default function ThreeReasons() {
  const reasons = [
    {
      icon: Zap,
      title: 'AGILIDADE IMBATÍVEL',
      items: [
        'Reparos simples: 10-30 minutos',
        'Reparos complexos: máximo 60 minutos',
        'Enquanto você toma um café, seu celular fica novo'
      ],
      color: 'from-[#0066FF] to-[#0052CC]'
    },
    {
      icon: Shield,
      title: 'MAIOR GARANTIA DA REGIÃO',
      items: [
        '120 dias de garantia (4x mais que a concorrência)',
        'Se der problema, consertamos de novo GRÁTIS',
        'Sua tranquilidade é nossa prioridade'
      ],
      color: 'from-[#00C851] to-[#00A845]'
    },
    {
      icon: Gift,
      title: 'PELÍCULA DE PROTEÇÃO GRÁTIS',
      items: [
        'Em todo reparo, você ganha uma película',
        'Protege seu investimento desde o primeiro dia',
        'Economia de R$ 50 que fica no seu bolso'
      ],
      color: 'from-[#FF6F00] to-[#E55A00]'
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            3 Motivos Para Nunca Mais Procurar Outra Assistência
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0066FF] to-[#00C851] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 
                         transition-all duration-500 p-8 border-2 border-transparent hover:border-[#00FFFF]/30
                         hover:bg-gradient-to-br hover:from-white hover:to-blue-50/20"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-center mb-6">
                  <div className={`inline-flex w-20 h-20 rounded-full bg-gradient-to-r ${reason.color} 
                                 items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300
                                 shadow-lg group-hover:shadow-xl`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{reason.title}</h3>
                </div>

                <ul className="space-y-3">
                  {reason.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-[#00C851] flex-shrink-0 mt-2"></div>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}