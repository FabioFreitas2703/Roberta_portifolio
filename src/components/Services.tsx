import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Home, ClipboardCheck } from "lucide-react";

const services  = [
  {
    icon: Heart,
    title: "Cuidados Gerais",
    description: "Administração de medicamentos, curativos, verificação de sinais vitais e suporte ao paciente.",
  },
  {
    icon: Home,
    title: "Atendimento Domiciliar",
    description: "Cuidados de enfermagem no conforto do seu lar, com horários flexíveis e atendimento personalizado.",
  },
  {
    icon: ClipboardCheck,
    title: "Acompanhamento",
    description: "Monitoramento contínuo de condições de saúde crônicas e pós-operatório.",
  },
];

const Services = () => {
  return (
    <section id = "servicos"className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Serviços Oferecidos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Atendimento completo e humanizado para todas as suas necessidades de saúde
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
