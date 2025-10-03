import React from 'react';
import { ArrowRight, Zap, Shield, Gift } from 'lucide-react';

interface FinalCTAProps {
  onOpenPopup: () => void;
}

export default function FinalCTA({ onOpenPopup }: FinalCTAProps) {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-[#00031c] via-gray-800 to-blue-900 text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
          <div className="absolute top-20 right-20 w-3 h-3 bg-purple-400 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-10 right-1/3 w-4 h-4 bg-orange-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Headline */}
          <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
            Não Deixe Seu Celular 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {' '}Te Deixar Na Mão
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 md:mb-12 leading-relaxed px-4">
            Seja para um reparo urgente ou para comprar seu novo smartphone, a 
            <strong className="text-white"> Liba Express</strong> é sua melhor escolha na Santa Ifigênia. 
            Agilidade, garantia e preço justo em um só lugar.
          </p>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform group-hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Velocidade</h3>
                <p className="text-gray-300">Reparos em até 30 minutos</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform group-hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Garantia</h3>
                <p className="text-gray-300">120 dias de proteção</p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform group-hover:scale-105 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Brinde</h3>
                <p className="text-gray-300">Película grátis incluída</p>
              </div>
            </div>
          </div>

          {/* Final CTA Button */}
          <div className="space-y-6">
            <button
              onClick={onOpenPopup}
              className="group bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 hover:from-green-400 hover:via-blue-400 hover:to-purple-400
                       text-white font-bold text-2xl lg:text-3xl px-12 py-6 rounded-full shadow-2xl 
                       transform hover:scale-110 transition-all duration-500 
                       animate-pulse-slow inline-flex items-center space-x-4
                       border-2 border-white/20 hover:border-white/40"
            >
              <span>QUERO MEU DESCONTO DE 10%</span>
              <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </button>

            <p className="text-lg text-gray-400">
              ⏰ Oferta válida apenas hoje • 🎯 Sem compromisso • 📱 (11) 95415-4054
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 border-t border-white/20 pt-8">
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span>Loja Física Verificada</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                <span>Anos de Experiência</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                <span>Santa Ifigênia</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                <span>Preço Justo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}