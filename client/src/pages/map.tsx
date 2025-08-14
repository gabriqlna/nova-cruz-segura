import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RiskLowIcon, RiskMediumIcon, RiskHighIcon } from "@/components/icons";
import { riskLevelMap, type RiskLevel } from "@/lib/types";
import type { Neighborhood } from "@shared/schema";

export default function Map() {
  const { data: neighborhoods = [], isLoading } = useQuery<Neighborhood[]>({
    queryKey: ["/api/neighborhoods"],
  });

  const getRiskIcon = (riskLevel: RiskLevel) => {
    switch (riskLevel) {
      case "high":
        return <RiskHighIcon className="w-6 h-6 text-red-600" size={24} />;
      case "medium":
        return <RiskMediumIcon className="w-6 h-6 text-orange-600" size={24} />;
      default:
        return <RiskLowIcon className="w-6 h-6 text-green-600" size={24} />;
    }
  };

  const getRiskBg = (riskLevel: RiskLevel) => {
    switch (riskLevel) {
      case "high":
        return "bg-red-100 border-red-200";
      case "medium":
        return "bg-orange-100 border-orange-200";
      default:
        return "bg-green-100 border-green-200";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando mapa...</p>
        </div>
      </div>
    );
  }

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
          <h1 className="text-xl font-semibold">Mapa / Hotspots</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 pb-20">
        {/* Legend */}
        <Alert className="bg-blue-50 border-blue-200 mb-4">
          <AlertDescription className="text-blue-800">
            <strong>Legenda:</strong> Verde = baixo • Laranja = médio • Vermelho = alto
          </AlertDescription>
        </Alert>

        {/* Neighborhood Grid */}
        <div className="grid grid-cols-2 gap-3">
          {neighborhoods.map((neighborhood) => (
            <div
              key={neighborhood.id}
              className={`${getRiskBg(neighborhood.riskLevel)} border rounded-xl p-4`}
              data-testid={`neighborhood-${neighborhood.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <h3 className="font-semibold text-gray-800 mb-2">{neighborhood.name}</h3>
              <p className="text-sm text-gray-600 mb-3">
                Risco: {riskLevelMap[neighborhood.riskLevel].text}
              </p>
              <div className="flex justify-end">
                {getRiskIcon(neighborhood.riskLevel)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
