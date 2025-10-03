import React from 'react';
import { Smartphone, CheckCircle, Star, ArrowRight } from 'lucide-react';

interface PhoneSalesProps {
  onOpenPopup: () => void;
}

export default function PhoneSales({ onOpenPopup }: PhoneSalesProps) {
  const iphoneFeatures = [
    'Produtos 100% originais e certificados',
    'Status, qualidade e durabilidade Apple',
    'Perfeito para quem quer o melhor da tecnologia',
    '90 dias de garantia inclusa'
  ];

  const xiaomiFeatures = [
    'Trabalho: Processador potente',
    'Fotografia: Câmeras profissionais',
    'Bateria: Duração de até 2 dias',
    'Tecnologia avançada sem pesar no bolso',
    '90 dias de garantia inclusa'
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            iPhones e Xiaomi Originais com Preço Justo
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Celulares novos com garantia e qualidade garantida
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* iPhone Section */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#00031c] to-gray-700 rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-32 h-32 border border-white/20 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/20 rounded-full"></div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-gray-900" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">iPhone</h3>
                    <p className="text-gray-300">Para Quem Valoriza Qualidade</p>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {iphoneFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-100">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center space-x-2 mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-300">Qualidade Premium</span>
                </div>

                <button
                  onClick={onOpenPopup}
                  className="w-full bg-white text-gray-900 font-bold py-4 px-6 rounded-xl 
                           hover:bg-gray-100 transition-all duration-300 transform hover:scale-105
                           inline-flex items-center justify-center space-x-2 group"
                >
                  <span>Ver iPhones Disponíveis</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Xiaomi Section */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#FF6F00] to-[#E55A00] rounded-3xl p-8 text-white shadow-2xl overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-4 right-4 w-32 h-32 border border-white/20 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/20 rounded-full"></div>
              </div>

              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-[#FF6F00]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Xiaomi</h3>
                    <p className="text-orange-100">Custo-Benefício Imbatível</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-4">Modelos para cada necessidade:</h4>
                  <ul className="space-y-3">
                    {xiaomiFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" />
                        <span className="text-orange-50">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center space-x-2 mb-6">
                  <div className="flex text-yellow-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <span className="text-orange-100">Melhor Custo-Benefício</span>
                </div>

                <button
                  onClick={onOpenPopup}
                  className="w-full bg-white text-[#FF6F00] font-bold py-4 px-6 rounded-xl 
                           hover:bg-gray-100 transition-all duration-300 transform hover:scale-105
                           inline-flex items-center justify-center space-x-2 group"
                >
                  <span>Ver Xiaomi Disponíveis</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { text: '100% Originais', icon: CheckCircle },
            { text: '90 Dias Garantia', icon: Star },
            { text: 'Preço Justo', icon: CheckCircle },
            { text: 'Entrega Imediata', icon: Star }
          ].map((badge, index) => {
            const IconComponent = badge.icon;
            return (
              <div key={index} className="text-center p-4">
                <IconComponent className="w-8 h-8 text-[#00C851] mx-auto mb-2" />
                <span className="text-gray-700 font-medium">{badge.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}