import React from 'react';
import { 
  Smartphone, 
  Battery, 
  Volume2, 
  Camera, 
  Zap, 
  Droplets, 
  Settings,
  ArrowRight 
} from 'lucide-react';

interface TechnicalAssistanceProps {
  onOpenPopup: () => void;
}

export default function TechnicalAssistance({ onOpenPopup }: TechnicalAssistanceProps) {
  const problems = [
    { 
      icon: Smartphone, 
      text: 'Tela quebrada ou trincada', 
      color: 'text-red-500',
      whatsappMessage: 'Olá! Vim da landing page e quero trocar minha tela com 10% OFF. Pode me ajudar?'
    },
    { 
      icon: Battery, 
      text: 'Bateria viciada ou que não carrega', 
      color: 'text-green-500',
      whatsappMessage: 'Olá! Vim da landing page e quero trocar minha bateria com 10% OFF. Pode me ajudar?'
    },
    { 
      icon: Settings, 
      text: 'Botões que não funcionam', 
      color: 'text-blue-500',
      whatsappMessage: 'Olá! Vim da landing page e preciso consertar os botões do meu celular com 10% OFF. Pode me ajudar?'
    },
    { 
      icon: Volume2, 
      text: 'Problemas de áudio ou microfone', 
      color: 'text-purple-500',
      whatsappMessage: 'Olá! Vim da landing page e tenho problemas de áudio/microfone no meu celular. Quero o desconto de 10% OFF!'
    },
    { 
      icon: Zap, 
      text: 'Entrada de carregador danificada', 
      color: 'text-orange-500',
      whatsappMessage: 'Olá! Vim da landing page e preciso consertar a entrada de carregador com 10% OFF. Pode me ajudar?'
    },
    { 
      icon: Droplets, 
      text: 'Smartphone molhado', 
      color: 'text-cyan-500',
      whatsappMessage: 'Olá! Vim da landing page e meu smartphone molhou. Preciso de ajuda urgente com 10% OFF!'
    },
    { 
      icon: Camera, 
      text: 'Câmera embaçada ou com defeito', 
      color: 'text-indigo-500',
      whatsappMessage: 'Olá! Vim da landing page e tenho problemas na câmera do meu celular. Quero o desconto de 10% OFF!'
    },
  ];

  const handleProblemClick = (whatsappMessage: string) => {
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/5511954154054?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const prices = [
    { 
      service: 'Troca de tela', 
      image: '/images/tela-quebrada.png',
      description: 'Telas originais e de qualidade'
    },
    { 
      service: 'Troca de bateria', 
      image: '/images/bateria-iphone.png',
      description: 'Baterias de alta durabilidade'
    },
    { 
      service: 'Reparos diversos', 
      image: '/images/reparo-ferramentas.png',
      description: 'Orçamento personalizado'
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Seu Celular Quebrou? Nós Consertamos 
            <span className="text-[#0066FF]"> NA HORA!</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Problemas que resolvemos com agilidade e garantia de 120 dias
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <button
                key={index}
                onClick={() => handleProblemClick(problem.whatsappMessage)}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 
                         transition-all duration-300 border-l-4 border-[#0066FF] group
                         hover:bg-blue-50 cursor-pointer text-left w-full"
              >
                <div className="flex items-start space-x-4">
                  <div className={`${problem.color} group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">{problem.text}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Differential */}
        <div className="bg-gradient-to-r from-[#00031c] to-[#0052CC] rounded-3xl p-8 text-white mb-16">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Diferencial Único da Liba Express</h3>
            <p className="text-xl leading-relaxed max-w-4xl mx-auto">
              <strong>"Ajustamos o reparo ao SEU orçamento."</strong> Orçamento maior? Peças premium. 
              Orçamento menor? Peças econômicas. Mas a garantia de 120 dias é <strong>SEMPRE</strong> a mesma!
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Nossos Serviços</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {prices.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-1 
                         transition-all duration-300 border-2 border-transparent hover:border-[#00C851] group"
              >
                <div className="text-center space-y-4">
                  <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
                    <img 
                      src={item.image} 
                      alt={item.service}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{item.service}</h4>
                  <p className="text-gray-600">{item.description}</p>
                  <div className="text-sm text-[#0066FF] font-medium mt-2">+ Película grátis</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={onOpenPopup}
            className="bg-gradient-to-r from-[#00C851] to-[#00A845] hover:from-[#00A845] hover:to-[#008F39] 
                     text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl 
                     transform hover:scale-105 transition-all duration-300 
                     inline-flex items-center space-x-3 group"
          >
            <span>SOLICITAR ORÇAMENTO GRÁTIS</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}