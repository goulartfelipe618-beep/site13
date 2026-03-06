import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contato = () => {
  const info = [
    { icon: Mail, label: "E-mail", value: "contato@executivetransfer.com.br", href: "mailto:contato@executivetransfer.com.br" },
    { icon: Phone, label: "Telefone", value: "(11) 99999-9999", href: "tel:+5511999999999" },
    { icon: MessageCircle, label: "WhatsApp", value: "(11) 99999-9999", href: "https://wa.me/5511999999999" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Contato</h1>
          <p className="text-lg text-primary-foreground/80">Entre em contato conosco.</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-xl">
          <div className="space-y-6">
            {info.map((i) => (
              <a
                key={i.label}
                href={i.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-card rounded-lg border border-border p-5 shadow-sm hover:border-accent transition-colors"
              >
                <i.icon className="text-accent shrink-0" size={24} />
                <div>
                  <p className="text-sm text-muted-foreground">{i.label}</p>
                  <p className="font-medium text-foreground">{i.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8">
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                Falar pelo WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contato;
