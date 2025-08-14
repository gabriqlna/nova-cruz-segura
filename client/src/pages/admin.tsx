import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { riskLevelMap, type RiskLevel } from "@/lib/types";
import type { Neighborhood, WantedPerson } from "@shared/schema";

export default function Admin() {
  const [lastSeenInput, setLastSeenInput] = useState("");
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: neighborhoods = [] } = useQuery<Neighborhood[]>({
    queryKey: ["/api/neighborhoods"],
  });

  const { data: wantedPersons = [] } = useQuery<WantedPerson[]>({
    queryKey: ["/api/wanted"],
  });

  const updateRiskMutation = useMutation({
    mutationFn: async ({ name, riskLevel }: { name: string; riskLevel: RiskLevel }) => {
      const response = await apiRequest("PATCH", `/api/neighborhoods/${encodeURIComponent(name)}/risk`, {
        riskLevel,
      });
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/neighborhoods"] });
      toast({
        title: "Risco atualizado",
        description: `${variables.name} - ${riskLevelMap[variables.riskLevel].text}`,
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao atualizar risco.",
        variant: "destructive",
      });
    },
  });

  const updateCapturedMutation = useMutation({
    mutationFn: async ({ id, captured }: { id: string; captured: boolean }) => {
      const response = await apiRequest("PATCH", `/api/wanted/${id}/captured`, { captured });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wanted"] });
      toast({
        title: "Status atualizado",
        description: "Status de captura atualizado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao atualizar status.",
        variant: "destructive",
      });
    },
  });

  const updateLastSeenMutation = useMutation({
    mutationFn: async ({ id, lastSeen }: { id: string; lastSeen: string }) => {
      const response = await apiRequest("PATCH", `/api/wanted/${id}/last-seen`, { lastSeen });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wanted"] });
      toast({
        title: "Localização atualizada",
        description: "Último avistamento atualizado com sucesso.",
      });
      setLastSeenInput("");
      setSelectedPersonId(null);
    },
    onError: () => {
      toast({
        title: "Erro",
        description: "Falha ao atualizar localização.",
        variant: "destructive",
      });
    },
  });

  const handleUpdateLastSeen = () => {
    if (!selectedPersonId || !lastSeenInput.trim()) {
      toast({
        title: "Campo obrigatório",
        description: "Digite o local do avistamento.",
        variant: "destructive",
      });
      return;
    }

    updateLastSeenMutation.mutate({
      id: selectedPersonId,
      lastSeen: lastSeenInput.trim(),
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
          <h1 className="text-xl font-semibold">Admin • Simulador</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto pb-20">
        <Tabs defaultValue="neighborhoods" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white border-b border-gray-200 rounded-none">
            <TabsTrigger value="neighborhoods" data-testid="tab-neighborhoods">Bairros</TabsTrigger>
            <TabsTrigger value="wanted" data-testid="tab-wanted">Procurados</TabsTrigger>
          </TabsList>

          <TabsContent value="neighborhoods" className="p-4 space-y-4">
            {neighborhoods.map((neighborhood) => (
              <Card key={neighborhood.id} className="border border-gray-100 shadow-sm">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">{neighborhood.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {(["low", "medium", "high"] as RiskLevel[]).map((level) => (
                      <Button
                        key={level}
                        onClick={() => updateRiskMutation.mutate({ name: neighborhood.name, riskLevel: level })}
                        variant={neighborhood.riskLevel === level ? "default" : "outline"}
                        size="sm"
                        className={
                          neighborhood.riskLevel === level
                            ? level === "low"
                              ? "bg-green-600 hover:bg-green-700"
                              : level === "medium"
                              ? "bg-orange-600 hover:bg-orange-700"
                              : "bg-red-600 hover:bg-red-700"
                            : level === "low"
                            ? "border-green-300 text-green-700 hover:bg-green-50"
                            : level === "medium"
                            ? "border-orange-300 text-orange-700 hover:bg-orange-50"
                            : "border-red-300 text-red-700 hover:bg-red-50"
                        }
                        disabled={updateRiskMutation.isPending}
                        data-testid={`button-risk-${neighborhood.name.toLowerCase().replace(/\s+/g, '-')}-${level}`}
                      >
                        {riskLevelMap[level].text}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="wanted" className="p-4 space-y-4">
            {wantedPersons.map((person) => (
              <Card key={person.id} className="border border-gray-100 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex space-x-3">
                    <img
                      src={person.photoUrl}
                      alt={person.name}
                      className="w-16 h-16 rounded-lg object-cover"
                      data-testid={`admin-image-${person.id}`}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&size=64&background=e5e7eb&color=374151`;
                      }}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900" data-testid={`admin-name-${person.id}`}>
                        {person.name}
                      </h3>
                      <p className="text-sm text-gray-600">Crime: {person.crime}</p>
                      <p className="text-sm text-gray-600">Último avistamento: {person.lastSeen}</p>
                      
                      <div className="flex items-center mt-2 space-x-3">
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={person.captured}
                            onCheckedChange={(captured) =>
                              updateCapturedMutation.mutate({ id: person.id, captured })
                            }
                            disabled={updateCapturedMutation.isPending}
                            data-testid={`switch-captured-${person.id}`}
                          />
                          <Label className="text-sm">Capturado</Label>
                        </div>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="link"
                              size="sm"
                              className="text-primary hover:underline p-0 h-auto"
                              onClick={() => setSelectedPersonId(person.id)}
                              data-testid={`button-update-location-${person.id}`}
                            >
                              Atualizar avistamento
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md mx-auto">
                            <DialogHeader>
                              <DialogTitle>Atualizar último avistamento</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="lastSeen">Local/Bairro</Label>
                                <Input
                                  id="lastSeen"
                                  value={lastSeenInput}
                                  onChange={(e) => setLastSeenInput(e.target.value)}
                                  placeholder="Digite o local do avistamento"
                                  data-testid="input-last-seen"
                                />
                              </div>
                              <Button
                                onClick={handleUpdateLastSeen}
                                disabled={updateLastSeenMutation.isPending}
                                className="w-full"
                                data-testid="button-save-location"
                              >
                                {updateLastSeenMutation.isPending ? "Salvando..." : "Salvar"}
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
