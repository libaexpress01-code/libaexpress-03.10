import React, { useState, useEffect } from 'react';
import { X, Gift, ArrowRight, User, Phone, Mail, Settings } from 'lucide-react';

interface PopupFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PopupForm({ isOpen, onClose }: PopupFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    service: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send data to webhook
      const webhookData = {
        name: formData.name,
        whatsapp: formData.whatsapp,
        email: formData.email,
        service: formData.service,
        timestamp: new Date().toISOString(),
        source: 'Landing Page Liba Express'
      };

      await fetch('https://cayden-mousier-raymundo.ngrok-free.dev/webhook-test/2a3869ed-85b8-4637-a2c3-2297795de89c', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify(webhookData)
      });

      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Auto-redirect to WhatsApp after 3 seconds
      setTimeout(() => {
        const message = encodeURIComponent(
          `Olá! Vim da landing page e quero garantir meu desconto de 10%. Preciso de: ${formData.service || 'Informações gerais'}`
        );
        const whatsappUrl = `https://wa.me/5511954154054?text=${message}`;
        window.open(whatsappUrl, '_blank');
        onClose();
        setShowSuccess(false);
        setFormData({ name: '', whatsapp: '', email: '', service: '' });
      }, 3000);
    } catch (error) {
      console.error('Error sending webhook:', error);
      setIsSubmitting(false);
      // Still show success and redirect to WhatsApp even if webhook fails
      setShowSuccess(true);
      setTimeout(() => {
        const message = encodeURIComponent(
          `Olá! Vim da landing page e quero garantir meu desconto de 10%. Preciso de: ${formData.service || 'Informações gerais'}`
        );
        const whatsappUrl = `https://wa.me/5511954154054?text=${message}`;
        window.open(whatsappUrl, '_blank');
        onClose();
        setShowSuccess(false);
        setFormData({ name: '', whatsapp: '', email: '', service: '' });
      }, 3000);
    }
  };

  const formatWhatsApp = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
  };

  const handleWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatWhatsApp(e.target.value);
    setFormData({ ...formData, whatsapp: formatted });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {showSuccess ? (
          // Success State
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <Gift className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">🎉 Desconto Garantido!</h3>
            <p className="text-gray-600 mb-6">
              Parabéns! Seu desconto de 10% está garantido. Você será redirecionado para o WhatsApp em alguns segundos...
            </p>
            <div className="flex items-center justify-center space-x-2 text-green-600">
              <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        ) : (
          // Form State
          <>
            {/* Header */}
            <div className="relative bg-gradient-to-r from-[#0066FF] to-[#0052CC] text-white p-8 rounded-t-3xl">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">🎁 Garanta Seu Desconto de 10%</h2>
                <p className="text-blue-100">Preencha os dados e economize no seu primeiro serviço!</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {/* Name */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0066FF] focus:outline-none transition-colors"
                  placeholder="Digite seu nome completo"
                />
              </div>

              {/* WhatsApp */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.whatsapp}
                  onChange={handleWhatsAppChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0066FF] focus:outline-none transition-colors"
                  placeholder="(11) 99999-9999"
                  maxLength={15}
                />
              </div>

              {/* Email */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-1" />
                  E-mail *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0066FF] focus:outline-none transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              {/* Service */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Settings className="w-4 h-4 inline mr-1" />
                  O que você procura?
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#0066FF] focus:outline-none transition-colors"
                >
                  <option value="">Selecione um serviço</option>
                  <option value="Reparo de tela">Reparo de tela</option>
                  <option value="Reparo de bateria">Reparo de bateria</option>
                  <option value="Outros reparos">Outros reparos</option>
                  <option value="Comprar iPhone">Comprar iPhone</option>
                  <option value="Comprar Xiaomi">Comprar Xiaomi</option>
                  <option value="Orçamento geral">Orçamento geral</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#00C851] to-[#00A845] hover:from-[#00A845] hover:to-[#008F39] 
                         disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed
                         text-white font-bold text-lg py-4 px-6 rounded-xl shadow-lg 
                         transform hover:scale-105 disabled:hover:scale-100 transition-all duration-300 
                         flex items-center justify-center space-x-3"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Processando...</span>
                  </>
                ) : (
                  <>
                    <span>GARANTIR DESCONTO AGORA</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Trust Indicators */}
              <div className="text-center text-sm text-gray-500 space-y-1">
                <p>✓ Desconto válido apenas hoje</p>
                <p>✓ Sem compromisso • Resposta imediata</p>
                <p>✓ Seus dados estão seguros conosco</p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}