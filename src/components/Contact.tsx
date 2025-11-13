import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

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

        {/* Google Maps */}
        <div className="max-w-4xl mx-auto">
          <Card className="border-2">
            <CardContent className="p-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.4!2d-39.577!3d-16.377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDIyJzM3LjIiUyAzOcKwMzQnMzcuMiJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização eunamicro"
                className="rounded-lg"
              ></iframe>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
