import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import heroImage from "@/assets/hero-background.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            eunamicro
          </h1>
          <h2 className="text-2xl md:text-3xl mb-8 text-foreground/90 font-light">
            Soluções inteligentes em segurança eletrônica e tecnologia
          </h2>
          <p className="text-lg md:text-xl mb-10 text-foreground/80 leading-relaxed">
            Pesquisamos, desenvolvemos e implantamos soluções conectadas em segurança eletrônica e informática, entregando resultados com qualidade, eficácia e alto valor agregado.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              variant="hero"
              onClick={scrollToContact}
            >
              <Phone className="mr-2 h-5 w-5" />
              Fale conosco
            </Button>
            <Button 
              variant="outline"
              onClick={scrollToContact}
              className="text-base px-8 py-6 h-auto"
            >
              <Mail className="mr-2 h-5 w-5" />
              Solicitar orçamento
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
