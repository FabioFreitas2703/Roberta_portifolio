import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Letícia",
    text: "Profissional extremamente competente e atenciosa. Cuidou da minha mãe com muito carinho e dedicação.",
    rating: 5,
  },
  {
    name: "Fábio Silva",
    text: "Excelente atendimento! Pontual, profissional e muito humana. Recomendo de olhos fechados.",
    rating: 5,
  },
  {
    name: "Ana Paula",
    text: "Meu pai se recuperou muito bem graças aos cuidados dedicados. Sempre muito atenciosa e cuidadosa.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que Dizem os Pacientes
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Depoimentos de quem já experimentou o cuidado profissional e humanizado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="animate-fade-in-up hover:shadow-xl transition-shadow duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
