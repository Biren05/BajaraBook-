import React from "react";
import { MessageCircle } from "lucide-react";

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "9779800000000"; // change to your number
  const message = "Hello! I want to know more.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulse animation ring */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50"></span>

      {/* Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle className="text-white w-7 h-7" />
      </a>
    </div>
  );
};

export default WhatsAppButton;