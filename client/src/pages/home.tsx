import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapIcon, DangerIcon, WantedIcon, AdminIcon, TrafficIcon, CommunityIcon, ReportIcon } from "@/components/icons";
import { RiskChip } from "@/components/risk-chip";
import { categoryMap, type RiskLevel } from "@/lib/types";
import type { Neighborhood, Report } from "@shared/schema";

export default function Home() {
  const { data: neighborhoods = [] } = useQuery<Neighborhood[]>({
    queryKey: ["/api/neighborhoods"],
  });

  const { data: reports = [] } = useQuery<Report[]>({
    queryKey: ["/api/reports"],
  });

  // Calculate overall risk
  const overallRisk: RiskLevel = neighborhoods.some(n => n.riskLevel === "high") 
    ? "high" 
    : neighborhoods.some(n => n.riskLevel === "medium") 
    ? "medium" 
    : "low";

  const getIconForCategory = (category: string) => {
    switch (category) {
      case "transito":
        return <TrafficIcon className="w-5 h-5 text-orange-600" size={20} />;
      case "procurado":
        return <WantedIcon className="w-5 h-5 text-red-600" size={20} />;
      default:
        return <CommunityIcon className="w-5 h-5 text-yellow-600" size={20} />;
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary text-white p-4 shadow-lg">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="text-xl font-semibold">Nova Cruz Segura</h1>
          <div className="flex space-x-2">
            <Link href="/wanted">
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-600" data-testid="button-wanted">
                <WantedIcon className="w-5 h-5" size={20} />
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-600" data-testid="button-admin">
                <AdminIcon className="w-5 h-5" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-md mx-auto p-4 pb-20 space-y-4">
        {/* Risk Overview Card */}
        <Card className="shadow-sm border border-gray-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-800">Panorama de Segurança</h2>
                <p className="text-sm text-gray-500 mt-1">Última atualização: agora</p>
                <div className="flex items-center mt-3">
                  <span className="text-sm text-gray-600 mr-2">Risco geral:</span>
                  <RiskChip riskLevel={overallRisk} />
                </div>
              </div>
              <Link href="/map">
                <Button className="bg-primary hover:bg-primary-dark" data-testid="button-map">
                  <MapIcon className="w-4 h-4 mr-2" size={16} />
                  Mapa
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Link href="/report">
            <Button 
              variant="outline" 
              className="w-full h-16 bg-blue-50 border-blue-200 text-primary hover:bg-blue-100"
              data-testid="button-report"
            >
              <ReportIcon className="w-5 h-5 mr-2" size={20} />
              Denunciar
            </Button>
          </Link>
          <Link href="/wanted">
            <Button 
              variant="outline" 
              className="w-full h-16 border-gray-200 text-gray-700 hover:bg-gray-50"
              data-testid="button-wanted-main"
            >
              <WantedIcon className="w-5 h-5 mr-2" size={20} />
              Procurados
            </Button>
          </Link>
        </div>

        {/* Recent Incidents */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Últimas ocorrências</h3>
          
          {reports.length === 0 ? (
            <Card>
              <CardContent className="p-4 text-center text-gray-500">
                Sem ocorrências recentes.
              </CardContent>
            </Card>
          ) : (
            reports.slice(0, 5).map((report) => (
              <Card key={report.id} className="border border-gray-100">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      {getIconForCategory(report.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900" data-testid={`report-title-${report.id}`}>
                        {report.neighborhood} • {categoryMap[report.category as keyof typeof categoryMap]?.text || report.category.toUpperCase()}
                      </p>
                      <p className="text-sm text-gray-600 mt-1" data-testid={`report-description-${report.id}`}>
                        {report.description}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500" data-testid={`report-time-${report.id}`}>
                      {formatTime(report.createdAt)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
