import { cn } from "@/lib/utils";
import { riskLevelMap, type RiskLevel } from "@/lib/types";

interface RiskChipProps {
  riskLevel: RiskLevel;
  className?: string;
}

export function RiskChip({ riskLevel, className }: RiskChipProps) {
  const risk = riskLevelMap[riskLevel];
  
  return (
    <span
      className={cn(
        "px-3 py-1 rounded-full text-sm font-medium",
        risk.color,
        className
      )}
      data-testid={`risk-chip-${riskLevel}`}
    >
      Risco {risk.text}
    </span>
  );
}
