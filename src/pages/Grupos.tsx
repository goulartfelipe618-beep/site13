import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GroupForm } from "@/components/GroupForm";
import { Users, Bus, MapPin } from "lucide-react";

const Grupos = () => {
  const benefits = [
    { icon: Bus, title: "Vans e Ônibus", desc: "Frota completa para grupos de qualquer tamanho." },
    { icon: Users, title: "Eventos e Casamentos", desc: "Logística inteligente para seu evento especial." },
    { icon: MapPin, title: "Turismo", desc: "Excursões com conforto e segurança." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Solicite para seu Grupo</h1>
          <p className="text-lg text-primary-foreground/80">
            Logística inteligente para eventos, casamentos e turismo.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {benefits.map((b) => (
              <div key={b.title} className="bg-card rounded-lg border border-border p-6 text-center shadow-sm">
                <b.icon className="mx-auto mb-3 text-accent" size={32} />
                <h3 className="font-semibold text-foreground mb-1">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <GroupForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Grupos;
