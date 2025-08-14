import { cn } from "@/lib/utils";
import { riskLevelMap, type RiskLevel } from "@/lib/types";
import { RiskLowIcon, RiskMediumIcon, RiskHighIcon } from "./icons";

interface RiskChipProps {
  riskLevel: RiskLevel;
  className?: string;
}

export function RiskChip({ riskLevel, className }: RiskChipProps) {
  const risk = riskLevelMap[riskLevel];
  
  const getRiskIcon = () => {
    switch (riskLevel) {
      case "high":
        return <RiskHighIcon className="w-4 h-4 mr-1" size={16} />;
      case "medium":
        return <RiskMediumIcon className="w-4 h-4 mr-1" size={16} />;
      default:
        return <RiskLowIcon className="w-4 h-4 mr-1" size={16} />;
    }
  };
  
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        risk.color,
        className
      )}
      data-testid={`risk-chip-${riskLevel}`}
    >
      {getRiskIcon()}
      Risco {risk.text}
    </span>
  );
}
