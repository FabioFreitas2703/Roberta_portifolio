import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import heroImage from "@/assets/hero-nurse.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Roberta Cristina
              Técnica de {""}
              <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                Enfermagem
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Oferecendo atendimento personalizado e humanizado com experiência 
              em cuidados de saúde domiciliar e hospitalar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/5581993757370" target="_blank">
              <Button size="lg" className="text-base">
                <Phone className="mr-2 h-5 w-5" />
                Agendar Consulta
              </Button>
              </a>
              <a href="#servicos">
                <Button size="lg" variant="outline" className="text-base">
                Conheça os Serviços
              </Button>
              </a>
            </div>
          </div>
          
          <div className="relative animate-fade-in-up">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Enfermeira profissional"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
