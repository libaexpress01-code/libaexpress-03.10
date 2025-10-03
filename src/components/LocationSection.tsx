import React from 'react';
import { MapPin, Clock, Brain as Train, Store } from 'lucide-react';

export default function LocationSection() {
  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Venha Conhecer Nossa Loja na Santa Ifigênia
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            No coração da maior galeria de eletrônicos do Brasil
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Location Info */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Endereço</h3>
                    <p className="text-gray-600">
                      Rua Santa Ifigênia, 51 - Loja 02<br />
                      São Paulo - SP
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Horário</h3>
                    <p className="text-gray-600">
                      Segunda a Sexta: 9h às 18h<br />
                      Sábado: 9h às 15h
                    </p>
                  </div>
                </div>

                {/* Metro */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Train className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Metrô</h3>
                    <p className="text-gray-600">
                      A 2 min da São Bento<br />
                      5 min da Luz | 8 min da República
                    </p>
                  </div>
                </div>

                {/* Store */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Store className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Loja Física</h3>
                    <p className="text-gray-600">
                      Tradição e confiança<br />
                      há anos em São Paulo
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Message */}
            <div className="bg-gradient-to-r from-[#00031c] to-[#0052CC] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Por que confiar na Liba Express?</h3>
              <p className="text-lg leading-relaxed">
                Localizada no coração da Santa Ifigênia, a maior galeria de eletrônicos do Brasil, 
                temos anos de experiência servindo São Paulo com excelência, agilidade e os melhores preços da região.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
                  ✓ Loja física verificada
                </span>
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
                  ✓ Anos de tradição
                </span>
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
                  ✓ Localização privilegiada
                </span>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative">
            <div className="rounded-2xl h-96 shadow-lg overflow-hidden relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197!2d-46.6394!3d-23.5489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5851f6b1c7a3%3A0x4b1b1b1b1b1b1b1b!2sR.%20Santa%20Ifig%C3%AAnia%2C%2051%20-%20Rep%C3%BAblica%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Liba Express"
              ></iframe>
              
              {/* Overlay with business info */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <h4 className="font-bold text-gray-900">Liba Express</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  Rua Santa Ifigênia, 51 - Loja 02<br />
                  República, São Paulo - SP
                </p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>📍 A 2 min do Metrô São Bento</p>
                  <p>🕒 Seg-Sex: 9h às 18h | Sáb: 9h às 15h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}