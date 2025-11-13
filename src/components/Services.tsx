import { FileCheck, Wrench, Eye, HeartHandshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import accessSystemImage from "@/assets/access-system.jpg";
import monitoringImage from "@/assets/monitoring-dashboard.jpg";
import alarmPanelImage from "@/assets/alarm-panel.jpg";
import dvrSystemImage from "@/assets/dvr-system.jpg";

const Services = () => {
  const services = [
    {
      icon: FileCheck,
      title: "Projetos e consultoria",
      items: [
        "Projeto técnico completo em segurança eletrônica",
        "Auditoria de vulnerabilidades em segurança patrimonial",
        "Consultoria para automação, redes e infraestrutura",
      ],
    },
    {
      icon: Wrench,
      title: "Implantação e instalação",
      items: [
        "Instalação de sistemas de CFTV e monitoramento",
        "Implantação de controle de acesso físico e digital",
        "Configuração de redes e integração de sistemas",
      ],
    },
    {
      icon: Eye,
      title: "Monitoramento e operação",
      items: [
        "Monitoramento 24h de alarmes e imagens",
        "Portaria remota e assistência operacional",
        "Acompanhamento técnico e relatórios gerenciais",
      ],
    },
    {
      icon: HeartHandshake,
      title: "Suporte e manutenção",
      items: [
        "Manutenção preventiva e corretiva",
        "Suporte técnico remoto e presencial",
        "Assistência emergencial",
        "Contratos de SLA com prazos garantidos",
        "Manual operacional e acompanhamento pós-implantação",
      ],
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nossos serviços
          </h2>
          <p className="text-xl text-foreground/80">
            Oferecemos soluções completas em segurança eletrônica e tecnologia, do planejamento à manutenção.
          </p>
        </div>

        {/* Imagens ilustrativas */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <img 
              src={accessSystemImage} 
              alt="Controle de acesso biométrico" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
              <p className="p-4 text-sm font-semibold text-foreground">Controle de acesso</p>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <img 
              src={monitoringImage} 
              alt="Monitoramento e análise" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
              <p className="p-4 text-sm font-semibold text-foreground">Monitoramento 24/7</p>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <img 
              src={alarmPanelImage} 
              alt="Central de alarmes" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
              <p className="p-4 text-sm font-semibold text-foreground">Sistemas de alarme</p>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <img 
              src={dvrSystemImage} 
              alt="Gravadores DVR" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
              <p className="p-4 text-sm font-semibold text-foreground">Gravação digital</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
