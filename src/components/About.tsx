import { CheckCircle } from "lucide-react";

const qualifications = [
  "Técnica em Enfermagem",
  "Especialização em Home Care",
  "Certificação em Primeiros Socorros",
  
];

const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Sobre Mim
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Meu nome é Roberta Cristina sou enfermeira dedicada com experiência em cuidados de saúde. 
              Minha missão é proporcionar atendimento de qualidade, sempre priorizando o bem-estar 
              e a dignidade de cada paciente.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Acredito que cada paciente merece cuidados personalizados e atenção individualizada. 
              Trabalho com compaixão, profissionalismo e dedicação em cada atendimento.
            </p>
            <div className="space-y-3">
              {qualifications.map((qual, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground">{qual}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in-up">
            <div className="bg-gradient-to-br from-primary to-primary-light rounded-2xl p-8 text-primary-foreground">
              <blockquote className="text-xl italic mb-4">
                "O cuidado não é apenas uma profissão, é uma vocação que exige dedicação, 
                empatia e amor ao próximo."
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center text-2xl">
                  ❤️
                </div>
                <div>
                  <p className="font-semibold">Enfermeira Dedicada</p>
                  <p className="text-sm text-primary-foreground/80">Profissional de Saúde</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
