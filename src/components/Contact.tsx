import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import serverRackImage from "@/assets/server-rack.jpg";
import networkCablesImage from "@/assets/network-cables.jpg";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      value: "(73) 3261-4656",
      link: "tel:+557332614656",
    },
    {
      icon: Mail,
      title: "Email",
      value: "durval.neto@eunamicro.com",
      link: "mailto:durval.neto@eunamicro.com",
    },
    {
      icon: MapPin,
      title: "Endereço",
      value: "Av. Demetrio Couto Guerrier, 89 - Centro, Eunápolis/BA - 45.820-095",
      link: "https://maps.google.com/?q=Av.+Demetrio+Couto+Guerrier,+89+-+Centro,+Eunápolis/BA",
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      value: "Segunda a sexta: 08h às 18h | Sábado: 08h às 12h",
    },
    {
      icon: Instagram,
      title: "Instagram",
      value: "@eunamicro",
      link: "https://www.instagram.com/eunamicro?igsh=MWhjdGsxMHB1OG9xeQ==",
    },
  ];

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Entre em contato
          </h2>
          <p className="text-xl text-foreground/80">
            Estamos prontos para atender suas necessidades em segurança eletrônica e tecnologia.
          </p>
        </div>

        {/* Imagens ilustrativas */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <img 
              src={serverRackImage} 
              alt="Infraestrutura de servidores" 
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
              <p className="p-4 text-lg font-semibold text-foreground">Infraestrutura robusta</p>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden shadow-lg">
            <img 
              src={networkCablesImage} 
              alt="Cabeamento estruturado" 
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
              <p className="p-4 text-lg font-semibold text-foreground">Cabeamento profissional</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <Card key={index} className="border-2 hover:border-primary transition-all h-full">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">{item.title}</h3>
                      <p className="text-sm text-foreground/80">{item.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );

            return item.link ? (
              <a
                key={index}
                href={item.link}
                target={item.link.startsWith("http") ? "_blank" : undefined}
                rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block hover:scale-105 transition-transform"
              >
                {content}
              </a>
            ) : (
              content
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
