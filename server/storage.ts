import { 
  type Neighborhood, 
  type InsertNeighborhood,
  type Report,
  type InsertReport,
  type WantedPerson,
  type InsertWantedPerson,
  type RiskLevel
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Neighborhoods
  getNeighborhoods(): Promise<Neighborhood[]>;
  updateNeighborhoodRisk(name: string, riskLevel: RiskLevel): Promise<Neighborhood>;
  
  // Reports
  getReports(): Promise<Report[]>;
  createReport(report: InsertReport): Promise<Report>;
  
  // Wanted Persons
  getWantedPersons(): Promise<WantedPerson[]>;
  updateWantedPersonCaptured(id: string, captured: boolean): Promise<WantedPerson>;
  updateWantedPersonLastSeen(id: string, lastSeen: string): Promise<WantedPerson>;
}

export class MemStorage implements IStorage {
  private neighborhoods: Map<string, Neighborhood>;
  private reports: Map<string, Report>;
  private wantedPersons: Map<string, WantedPerson>;

  constructor() {
    this.neighborhoods = new Map();
    this.reports = new Map();
    this.wantedPersons = new Map();
    
    // Initialize with mock data
    this.initializeData();
  }

  private initializeData() {
    // Initialize neighborhoods
    const neighborhoodData = [
      { name: "Centro", riskLevel: "medium" as RiskLevel },
      { name: "Bairro Norte", riskLevel: "high" as RiskLevel },
      { name: "Bairro Sul", riskLevel: "low" as RiskLevel },
      { name: "Zona Rural", riskLevel: "medium" as RiskLevel },
    ];

    neighborhoodData.forEach(data => {
      const id = randomUUID();
      const neighborhood: Neighborhood = { id, ...data };
      this.neighborhoods.set(id, neighborhood);
    });

    // Initialize reports
    const reportData = [
      {
        neighborhood: "Bairro Norte",
        description: "Cruzamento sem semáforo funcionando.",
        category: "transito" as const,
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      },
      {
        neighborhood: "Centro",
        description: "Praça Principal com lâmpadas apagadas.",
        category: "comunidade" as const,
        createdAt: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
      },
    ];

    reportData.forEach(data => {
      const id = randomUUID();
      const report: Report = { id, ...data };
      this.reports.set(id, report);
    });

    // Initialize wanted persons
    const wantedData = [
      {
        name: "João da Silva",
        crime: "Roubo (art. 157)",
        photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=256&h=256&fit=crop",
        lastSeen: "Bairro Norte",
        captured: false,
      },
      {
        name: "Maria Souza",
        crime: "Tráfico (art. 33)",
        photoUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=256&h=256&fit=crop",
        lastSeen: "Centro",
        captured: false,
      },
      {
        name: "Carlos Pereira",
        crime: "Homicídio (art. 121)",
        photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=256&h=256&fit=crop",
        lastSeen: "Zona Rural",
        captured: true,
      },
    ];

    wantedData.forEach(data => {
      const id = randomUUID();
      const wanted: WantedPerson = { id, ...data };
      this.wantedPersons.set(id, wanted);
    });
  }

  async getNeighborhoods(): Promise<Neighborhood[]> {
    return Array.from(this.neighborhoods.values());
  }

  async updateNeighborhoodRisk(name: string, riskLevel: RiskLevel): Promise<Neighborhood> {
    const neighborhood = Array.from(this.neighborhoods.values()).find(n => n.name === name);
    if (!neighborhood) {
      throw new Error(`Neighborhood ${name} not found`);
    }
    
    neighborhood.riskLevel = riskLevel;
    this.neighborhoods.set(neighborhood.id, neighborhood);
    return neighborhood;
  }

  async getReports(): Promise<Report[]> {
    return Array.from(this.reports.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const id = randomUUID();
    const report: Report = {
      ...insertReport,
      id,
      createdAt: new Date(),
    };
    this.reports.set(id, report);
    return report;
  }

  async getWantedPersons(): Promise<WantedPerson[]> {
    return Array.from(this.wantedPersons.values());
  }

  async updateWantedPersonCaptured(id: string, captured: boolean): Promise<WantedPerson> {
    const person = this.wantedPersons.get(id);
    if (!person) {
      throw new Error(`Wanted person ${id} not found`);
    }
    
    person.captured = captured;
    this.wantedPersons.set(id, person);
    return person;
  }

  async updateWantedPersonLastSeen(id: string, lastSeen: string): Promise<WantedPerson> {
    const person = this.wantedPersons.get(id);
    if (!person) {
      throw new Error(`Wanted person ${id} not found`);
    }
    
    person.lastSeen = lastSeen;
    this.wantedPersons.set(id, person);
    return person;
  }
}

export const storage = new MemStorage();
