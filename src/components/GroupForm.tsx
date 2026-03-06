import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

export const GroupForm = () => {
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Solicitação de grupo enviada!", description: "Nossa equipe entrará em contato." });
    setStep(1);
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tipo de Veículo</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="van">Van Executiva</SelectItem>
                    <SelectItem value="micro">Micro-ônibus</SelectItem>
                    <SelectItem value="onibus">Ônibus</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Nº de Passageiros</Label>
                <Input type="number" min={1} placeholder="Quantidade" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Endereço de Embarque</Label>
              <Input placeholder="Rua, número, bairro..." required />
            </div>
            <div className="space-y-2">
              <Label>Destino</Label>
              <Input placeholder="Endereço de destino" required />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Data/Hora de Ida</Label>
                <Input type="datetime-local" required />
              </div>
              <div className="space-y-2">
                <Label>Data/Hora de Retorno (opcional)</Label>
                <Input type="datetime-local" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Observações</Label>
              <Textarea placeholder="Detalhes do evento, paradas extras..." rows={3} />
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
                Solicitar para Grupo
              </Button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
