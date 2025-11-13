import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "5573999999999"; // Placeholder - ajustar com número real
  const message = encodeURIComponent("Olá! Gostaria de mais informações sobre os serviços da eunamicro.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-lg transition-colors flex items-center justify-center"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
};

export default WhatsAppButton;
