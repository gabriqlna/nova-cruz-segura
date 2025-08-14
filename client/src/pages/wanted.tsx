import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SightingModal } from "@/components/sighting-modal";
import { WantedIcon } from "@/components/icons";
import type { WantedPerson, Neighborhood } from "@shared/schema";

export default function Wanted() {
  const [selectedPerson, setSelectedPerson] = useState<WantedPerson | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: wantedPersons = [], isLoading } = useQuery<WantedPerson[]>({
    queryKey: ["/api/wanted"],
  });

  const { data: neighborhoods = [] } = useQuery<Neighborhood[]>({
    queryKey: ["/api/neighborhoods"],
  });

  const openSightingModal = (person: WantedPerson) => {
    setSelectedPerson(person);
    setIsModalOpen(true);
  };

  const closeSightingModal = () => {
    setSelectedPerson(null);
    setIsModalOpen(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando procurados...</p>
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
          <h1 className="text-xl font-semibold">Galeria de Procurados</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 pb-20 space-y-4">
        {wantedPersons.length === 0 ? (
          <Card>
            <CardContent className="p-4 text-center text-gray-500">
              Nenhum procurado cadastrado.
            </CardContent>
          </Card>
        ) : (
          wantedPersons.map((person) => (
            <Card 
              key={person.id} 
              className={`border border-gray-100 shadow-sm ${person.captured ? 'opacity-60' : ''}`}
            >
              <CardContent className="p-4">
                <div className="flex space-x-4">
                  <img
                    src={person.photoUrl}
                    alt={person.name}
                    className="w-20 h-20 rounded-lg object-cover border-2 border-gray-200"
                    data-testid={`image-${person.id}`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&size=80&background=e5e7eb&color=374151`;
                    }}
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-gray-900" data-testid={`name-${person.id}`}>
                        {person.name}
                      </h3>
                      {person.captured && (
                        <Badge className="bg-green-100 text-green-800" data-testid={`badge-captured-${person.id}`}>
                          Capturado
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1" data-testid={`crime-${person.id}`}>
                      Crime: {person.crime}
                    </p>
                    <p className="text-sm text-gray-600" data-testid={`last-seen-${person.id}`}>
                      Último avistamento: {person.lastSeen}
                    </p>
                    {!person.captured && (
                      <Button
                        onClick={() => openSightingModal(person)}
                        className="mt-3 bg-red-600 hover:bg-red-700 text-white"
                        size="sm"
                        data-testid={`button-report-sighting-${person.id}`}
                      >
                        <WantedIcon className="w-4 h-4 mr-2" size={16} />
                        Denunciar avistamento
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <SightingModal
        isOpen={isModalOpen}
        onClose={closeSightingModal}
        person={selectedPerson}
        neighborhoods={neighborhoods}
      />
    </div>
  );
}
