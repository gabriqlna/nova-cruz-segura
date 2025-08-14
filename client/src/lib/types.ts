export type RiskLevel = "low" | "medium" | "high";
export type Category = "transito" | "comunidade" | "procurado";

export const riskLevelMap = {
  low: { text: "Baixo", color: "bg-green-100 text-green-800" },
  medium: { text: "Médio", color: "bg-orange-100 text-orange-800" },
  high: { text: "Alto", color: "bg-red-100 text-red-800" },
} as const;

export const categoryMap = {
  transito: { text: "TRÂNSITO", icon: "traffic-cone" },
  comunidade: { text: "COMUNIDADE", icon: "triangle-alert" },
  procurado: { text: "PROCURADO", icon: "user-search" },
} as const;
