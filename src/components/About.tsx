import { Shield, Target, Users, Lightbulb, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import securityImage from "@/assets/security-cameras.jpg";

const About = () => {
  const commitments = [
    {
      icon: Shield,
      title: "Soluções completas",
      description: "Projetar e fornecer soluções integradas, eficientes e confiáveis em segurança eletrônica.",
    },
    {
      icon: Target,
      title: "Excelência no atendimento",
      description: "Entender e atender com precisão as necessidades de cada cliente.",
    },
    {
      icon: Users,
      title: "Valorização de pessoas",
      description: "Investir continuamente na formação e desenvolvimento de nossa equipe.",
    },
    {
      icon: Lightbulb,
      title: "Inovação tecnológica",
      description: "Pesquisar, aplicar e evoluir com as tecnologias emergentes em automação e monitoramento inteligente.",
    },
    {
      icon: TrendingUp,
      title: "Gestão da qualidade",
      description: "Manter e aprimorar o sistema de gestão, garantindo segurança, eficiência e performance.",
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Nossa missão
            </h2>
            <p className="text-xl text-foreground/80 leading-relaxed">
              Pesquisar, desenvolver e implantar soluções inteligentes e conectadas em segurança eletrônica e informática, entregando resultados com qualidade, eficácia e alto valor agregado.
            </p>
          </div>
          <div className="relative">
            <img 
              src={securityImage} 
              alt="Sistemas de segurança CFTV" 
              className="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Política da qualidade
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {commitments.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2 text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="max-w-4xl mx-auto text-center bg-card p-8 rounded-lg shadow-md border-2 border-primary/20">
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Nosso compromisso
          </h3>
          <p className="text-lg text-foreground/80 mb-4">
            Reafirmamos nosso compromisso em oferecer soluções completas, tecnológicas e seguras, unindo:
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-primary font-semibold text-lg">
            <span>Experiência</span>
            <span>•</span>
            <span>Inovação</span>
            <span>•</span>
            <span>Excelência técnica</span>
          </div>
          <p className="text-foreground/80 mt-4">
            Nosso foco é proporcionar tranquilidade, autonomia e eficiência operacional, por meio de sistemas que integram inteligência, monitoramento e tecnologia de ponta.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
