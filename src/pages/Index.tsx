import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TransferForm } from "@/components/TransferForm";
import { Car, Wifi, Clock, Shield } from "lucide-react";

const Index = () => {
  const features = [
    { icon: Car, title: "Veículos Premium", desc: "Frota de sedãs executivos e SUVs de última geração." },
    { icon: Wifi, title: "Wi-Fi a Bordo", desc: "Conectividade durante todo o seu trajeto." },
    { icon: Clock, title: "Pontualidade", desc: "Compromisso absoluto com seus horários." },
    { icon: Shield, title: "Motorista Bilíngue", desc: "Profissionais experientes e discretos." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Transporte Executivo de Alto Padrão
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-2">
              Sua viagem com o conforto e a pontualidade que você merece.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-lg border border-border p-6 text-center shadow-sm">
                <f.icon className="mx-auto mb-3 text-accent" size={32} />
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">
              Solicite seu Transfer
            </h2>
            <TransferForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
