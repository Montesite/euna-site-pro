import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import logo from "@/assets/eunamicro-logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo e Descrição */}
          <div className="lg:col-span-1">
            <img src={logo} alt="eunamicro" className="h-12 mb-4 brightness-0 invert" />
            <p className="text-sm text-secondary-foreground/80">
              Soluções inteligentes em segurança eletrônica e tecnologia com qualidade e excelência.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="tel:+557332614656" 
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (73) 3261-4656
                </a>
              </li>
              <li>
                <a 
                  href="mailto:durval.neto@eunamicro.com" 
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  durval.neto@eunamicro.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/eunamicro?igsh=MWhjdGsxMHB1OG9xeQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  @eunamicro
                </a>
              </li>
            </ul>
          </div>

          {/* Endereço e Horário */}
          <div>
            <h3 className="font-bold text-lg mb-4">Localização</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Av. Demetrio Couto Guerrier, 89<br />Centro - Eunápolis/BA<br />CEP: 45.820-095</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Seg a Sex: 08h às 18h<br />Sábado: 08h às 12h</span>
              </li>
            </ul>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-bold text-lg mb-4">Links rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-sm hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-sm hover:text-primary transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-sm hover:text-primary transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#planos" className="text-sm hover:text-primary transition-colors">
                  Planos
                </a>
              </li>
              <li>
                <a href="#contato" className="text-sm hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-secondary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60">
            <p>© {currentYear} EUNAMICRO SEGURANCA & TECNOLOGIA LTDA. Todos os direitos reservados.</p>
            <p className="text-xs">www.eunamicro.com.br</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
