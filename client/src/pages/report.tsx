import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ReportIcon } from "@/components/icons";
import type { Neighborhood } from "@shared/schema";

export default function Report() {
  const [, setLocation] = useLocation();
  const [neighborhood, setNeighborhood] = useState<string>("");
  const [category, setCategory] = useState<string>("comunidade");
  const [description, setDescription] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: neighborhoods = [] } = useQuery<Neighborhood[]>({
    queryKey: ["/api/neighborhoods"],
  });

  const reportMutation = useMutation({
    mutationFn: async (data: { neighborhood: string; category: string; description: string }) => {
      const response = await apiRequest("POST", "/api/reports", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      toast({
        title: "Denúncia enviada",
        description: "Obrigado pela informação!",
      });
      setTimeout(() => setLocation("/"), 1000);
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao enviar denúncia. Tente novamente.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!neighborhood || !description.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    reportMutation.mutate({
      neighborhood,
      category,
      description: description.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white p-4 shadow-lg">
        <div className="flex items-center space-x-3 max-w-md mx-auto">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white hover:bg-blue-600 p-1" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Denunciar problema</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 pb-20">
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Neighborhood Selection */}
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

              {/* Category Selection */}
              <div>
                <Label htmlFor="category">Categoria</Label>
                <Select value={category} onValueChange={setCategory} required>
                  <SelectTrigger data-testid="select-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="comunidade">Comunidade</SelectItem>
                    <SelectItem value="transito">Trânsito</SelectItem>
                    <SelectItem value="procurado">Avistamento de procurado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  placeholder="Ex.: rua escura, sinal quebrado, avistamento..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="resize-none"
                  data-testid="textarea-description"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={reportMutation.isPending}
                data-testid="button-submit-report"
              >
                <Send className="w-4 h-4 mr-2" />
                {reportMutation.isPending ? "Enviando..." : "Enviar denúncia"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
