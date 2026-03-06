import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Car, Wifi, Clock, Shield, Award, Heart } from "lucide-react";

const Sobre = () => {
  const diferenciais = [
    { icon: Car, title: "Carro Premium" },
    { icon: Wifi, title: "Wi-Fi a Bordo" },
    { icon: Clock, title: "Pontualidade" },
    { icon: Shield, title: "Segurança" },
    { icon: Award, title: "Motorista Profissional" },
    { icon: Heart, title: "Mimos a Bordo" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Sobre Nós</h1>
          <p className="text-lg text-primary-foreground/80">Conheça nossa história e nossos diferenciais.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Mais de 15 anos transformando trajetos em experiências
              </h2>
              <p className="text-muted-foreground mb-4">
                Fundada por um entusiasta da direção com mais de 15 anos de estrada, a ExecutiveTransfer
                nasceu do desejo de transformar cada trajeto em uma experiência de conforto, segurança e
                pontualidade.
              </p>
              <p className="text-muted-foreground mb-4">
                Nosso compromisso é oferecer um serviço de transporte executivo com excelência, 
                discrição e atenção aos detalhes. Cada viagem é planejada para que você chegue ao 
                seu destino com tranquilidade.
              </p>
              <p className="text-muted-foreground">
                Contamos com uma frota moderna de sedãs executivos, SUVs, vans e ônibus, sempre 
                higienizados e revisados. Nossos motoristas são profissionais treinados, bilíngues 
                e comprometidos com a sua satisfação.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {diferenciais.map((d) => (
                <div
                  key={d.title}
                  className="bg-card rounded-lg border border-border p-5 text-center shadow-sm"
                >
                  <d.icon className="mx-auto mb-2 text-accent" size={28} />
                  <span className="text-sm font-medium text-foreground">{d.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
