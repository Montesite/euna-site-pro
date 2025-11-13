import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import equipmentImage from "@/assets/equipment-installation.jpg";

const Plans = () => {
  const plans = [
    {
      name: "Essencial",
      description: "Para quem precisa de segurança básica com suporte garantido.",
      ideal: "Residências, pequenos comércios e pequenas empresas.",
      features: [
        "Monitoramento 24h de alarmes ou câmeras",
        "Suporte técnico remoto",
        "Visitas técnicas sob demanda",
        "Aplicativo para visualização e alertas",
        "Relatórios básicos de ocorrências",
      ],
    },
    {
      name: "Avançado",
      description: "Para quem precisa de segurança contínua com operação assistida.",
      ideal: "Condomínios, empresas em operação contínua, lojas, clínicas, escolas.",
      features: [
        "Tudo do Plano Essencial",
        "Manutenção preventiva periódica",
        "Prioridade de atendimento técnico",
        "Backup de imagens em nuvem",
        "Atualização de firmware/aparelhos",
        "Relatórios gerenciais detalhados",
      ],
      highlighted: true,
    },
    {
      name: "Premium",
      description: "Para quem precisa de segurança integrada e alta confiabilidade.",
      ideal: "Condomínios de médio e grande porte, indústrias, redes corporativas.",
      features: [
        "Tudo do Plano Avançado",
        "Monitoramento ativo e análise inteligente",
        "Operação assistida 24/7",
        "Portaria remota ou controle de acesso",
        "SLA com tempo de resposta garantido",
        "Substituição de equipamentos em garantia",
        "Reuniões de performance mensais",
      ],
    },
    {
      name: "Enterprise",
      description: "Para grandes operações que exigem projeto completo e gestão estratégica.",
      ideal: "Shoppings, órgãos públicos, redes empresariais, condomínios horizontais.",
      features: [
        "Estudo de risco + consultoria técnica",
        "Projeto avançado de segurança",
        "Equipe dedicada",
        "Painel operacional customizado",
        "Procedimentos e protocolos operacionais",
        "Relatórios executivos estratégicos",
      ],
    },
  ];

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
    <section id="planos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Nossos planos
          </h2>
          <p className="text-xl text-foreground/80">
            Escolha o plano ideal para suas necessidades de segurança e monitoramento.
          </p>
        </div>

        {/* Imagem ilustrativa */}
        <div className="relative rounded-lg overflow-hidden shadow-lg mb-12 max-w-4xl mx-auto">
          <img 
            src={equipmentImage} 
            alt="Equipamentos de segurança profissionais" 
            className="w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/60 flex items-center">
            <div className="p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
                Equipamentos de última geração
              </h3>
              <p className="text-lg text-foreground/80">
                Utilizamos tecnologia de ponta em todos os nossos projetos, garantindo máxima eficiência e segurança nos sistemas instalados.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`flex flex-col ${
                plan.highlighted ? "border-primary border-4 shadow-xl relative" : "border-2"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Mais popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="mb-6">
                  <p className="text-sm font-semibold text-primary mb-2">Ideal para:</p>
                  <p className="text-sm text-muted-foreground">{plan.ideal}</p>
                </div>
                <ul className="space-y-3 mb-6 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  className="w-full"
                  onClick={scrollToContact}
                >
                  Solicitar orçamento
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;
