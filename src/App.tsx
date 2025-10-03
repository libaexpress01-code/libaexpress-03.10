import React, { useEffect } from 'react';
import HeroSection from './components/HeroSection';
import ThreeReasons from './components/ThreeReasons';
import TechnicalAssistance from './components/TechnicalAssistance';
import PhoneSales from './components/PhoneSales';
import UrgencySection from './components/UrgencySection';
import LocationSection from './components/LocationSection';
import FinalCTA from './components/FinalCTA';
import PopupForm from './components/PopupForm';
import WhatsAppButton from './components/WhatsAppButton';
import { usePopupTimer } from './hooks/usePopupTimer';

function App() {
  const { showPopup, openPopup, closePopup } = usePopupTimer();

  useEffect(() => {
    // Update page title
    document.title = 'Liba Express - Reparo de Celular em 30min | Santa Ifigênia';
    
    // Add meta description
    const metaDescription = document.createElement('meta');
    metaDescription.name = 'description';
    metaDescription.content = 'Conserto de celular em até 30 minutos na Santa Ifigênia. Garantia de 120 dias + película grátis. iPhone e Xiaomi originais. Desconto de 10% hoje!';
    document.head.appendChild(metaDescription);

    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';

    return () => {
      document.head.removeChild(metaDescription);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <HeroSection onOpenPopup={openPopup} />
      <ThreeReasons />
      <TechnicalAssistance onOpenPopup={openPopup} />
      <PhoneSales onOpenPopup={openPopup} />
      <UrgencySection onOpenPopup={openPopup} />
      <LocationSection />
      <FinalCTA onOpenPopup={openPopup} />
      
      <PopupForm isOpen={showPopup} onClose={closePopup} />
      <WhatsAppButton />
    </div>
  );
}

export default App;