import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Telefone",
    info: "(11) 98765-4321",
    link: "tel:+5511987654321",
  },
  {
    icon: Mail,
    title: "Email",
    info: "contato@enfermagem.com",
    link: "mailto:contato@enfermagem.com",
  },
  {
    icon: MapPin,
    title: "Localização",
    info: "Recife, PE",
    link: "#",
  },
  {
    icon: Clock,
    title: "Horário",
    info: "Seg - Sex: 8h - 18h",
    link: "#",
  },
];

const Contact = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estou à disposição para atender você e sua família. Agende uma consulta hoje mesmo!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              <a
                href={item.link}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {item.info}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center animate-fade-in">
          <a href="https://wa.me/5581993757370" target="_blank">
          <Button size="lg" className="text-base">
            <Phone className="mr-2 h-5 w-5" />
            Agendar Atendimento
          </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
