import { useState, useEffect } from 'react';

export function usePopupTimer() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup after 45 seconds
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 45000);

    // Clear timer if component unmounts
    return () => clearTimeout(timer);
  }, []);

  const openPopup = () => setShowPopup(true);
  const closePopup = () => setShowPopup(false);

  return {
    showPopup,
    openPopup,
    closePopup
  };
}