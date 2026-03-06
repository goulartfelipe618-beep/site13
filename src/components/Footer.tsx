import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-3">
            Executive<span className="text-accent">Transfer</span>
          </h3>
          <p className="text-sm text-primary-foreground/70">
            Transporte executivo de alto padrão. Conforto, pontualidade e discrição em cada trajeto.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Navegação</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <Link to="/grupos" className="hover:text-accent transition-colors">Grupos</Link>
            <Link to="/sobre" className="hover:text-accent transition-colors">Sobre</Link>
            <Link to="/contato" className="hover:text-accent transition-colors">Contato</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contato</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span>contato@executivetransfer.com.br</span>
            <span>(11) 99999-9999</span>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm text-primary-foreground/50">
        © {new Date().getFullYear()} ExecutiveTransfer. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);
