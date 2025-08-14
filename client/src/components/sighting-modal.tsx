import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { WantedIcon } from "./icons";
import type { WantedPerson, Neighborhood } from "@shared/schema";

interface SightingModalProps {
  isOpen: boolean;
  onClose: () => void;
  person: WantedPerson | null;
  neighborhoods: Neighborhood[];
}

export function SightingModal({ isOpen, onClose, person, neighborhoods }: SightingModalProps) {
  const [neighborhood, setNeighborhood] = useState<string>("");
  const [observations, setObservations] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const sightingMutation = useMutation({
    mutationFn: async (data: { neighborhood: string; description: string }) => {
      const response = await apiRequest("POST", "/api/reports", {
        neighborhood: data.neighborhood,
        description: `Avistamento de ${person?.name}: ${data.description}`,
        category: "procurado",
      });
      return response.json();
    },
    onSuccess: async () => {
      if (person && neighborhood) {
        // Update last seen location
        await apiRequest("PATCH", `/api/wanted/${person.id}/last-seen`, {
          lastSeen: neighborhood,
        });
      }
      
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      queryClient.invalidateQueries({ queryKey: ["/api/wanted"] });
      
      toast({
        title: "Avistamento enviado",
        description: "Obrigado pela informação!",
      });
      
      handleClose();
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao enviar avistamento. Tente novamente.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!neighborhood || !observations.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    sightingMutation.mutate({
      neighborhood,
      description: observations.trim(),
    });
  };

  const handleClose = () => {
    setNeighborhood("");
    setObservations("");
    onClose();
  };

  if (!person) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto">
        <DialogHeader>
          <DialogTitle>Avistamento: {person.name}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="neighborhood">Bairro</Label>
            <Select value={neighborhood} onValueChange={setNeighborhood} required>
              <SelectTrigger data-testid="select-neighborhood">
                <SelectValue placeholder="Selecione um bairro" />
              </SelectTrigger>
              <SelectContent>
                {neighborhoods.map((n) => (
                  <SelectItem key={n.id} value={n.name}>
                    {n.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="observations">Observações</Label>
            <Textarea
              id="observations"
              placeholder="Roupa, direção, veículo..."
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              rows={3}
              className="resize-none"
              data-testid="textarea-observations"
              required
            />
          </div>

          <div className="flex space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
              data-testid="button-cancel"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={sightingMutation.isPending}
              data-testid="button-submit-sighting"
            >
              <Send className="w-4 h-4 mr-2" />
              {sightingMutation.isPending ? "Enviando..." : "Enviar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
