import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

type TripType = "ida" | "ida-volta" | "hora";

export const TransferForm = () => {
  const [step, setStep] = useState(1);
  const [tripType, setTripType] = useState<TripType>("ida");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Solicitação enviada!", description: "Entraremos em contato em breve." });
    setStep(1);
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6 md:p-8">
      {/* Trip type tabs */}
      <div className="flex gap-2 mb-6">
        {([["ida", "Somente Ida"], ["ida-volta", "Ida e Volta"], ["hora", "Por Hora"]] as const).map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setTripType(val)}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
              tripType === val
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Passageiros</Label>
                <Input type="number" min={1} placeholder="Nº de passageiros" required />
              </div>
              <div className="space-y-2">
                <Label>Data</Label>
                <Input type="date" required />
              </div>
              <div className="space-y-2">
                <Label>Hora</Label>
                <Input type="time" required />
              </div>
              {tripType === "hora" && (
                <div className="space-y-2">
                  <Label>Horas de serviço</Label>
                  <Input type="number" min={1} placeholder="Quantas horas?" required />
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label>Endereço de Embarque</Label>
              <Input placeholder="Rua, número, bairro..." required />
            </div>
            <div className="space-y-2">
              <Label>Destino</Label>
              <Input placeholder="Endereço de destino" required />
            </div>
            {tripType === "ida-volta" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Data de Retorno</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Hora de Retorno</Label>
                  <Input type="time" />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label>Mensagem (opcional)</Label>
              <Textarea placeholder="Alguma observação?" rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Cupom de Desconto</Label>
              <Input placeholder="Código do cupom" />
            </div>
            <Button
              type="button"
              onClick={() => setStep(2)}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
            >
              Próximo: Seus Dados
            </Button>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nome Completo</Label>
                <Input placeholder="Seu nome" required />
              </div>
              <div className="space-y-2">
                <Label>E-mail</Label>
                <Input type="email" placeholder="seu@email.com" required />
              </div>
              <div className="space-y-2">
                <Label>WhatsApp</Label>
                <Input placeholder="(00) 00000-0000" required />
              </div>
              <div className="space-y-2">
                <Label>Como nos encontrou?</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google">Google</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="indicacao">Indicação</SelectItem>
                    <SelectItem value="outro">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                Voltar
              </Button>
              <Button type="submit" className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                Solicitar Transfer
              </Button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
