import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { ShieldIcon, MapIcon, ReportIcon, WantedIcon } from "./icons";

const navItems = [
  { path: "/", icon: ShieldIcon, label: "Início", testId: "nav-home" },
  { path: "/map", icon: MapIcon, label: "Mapa", testId: "nav-map" },
  { path: "/report", icon: ReportIcon, label: "Denunciar", testId: "nav-report" },
  { path: "/wanted", icon: WantedIcon, label: "Procurados", testId: "nav-wanted" },
];

export function BottomNavigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex justify-around">
        {navItems.map(({ path, icon: Icon, label, testId }) => {
          const isActive = location === path;
          
          return (
            <Link
              key={path}
              href={path}
              className={cn(
                "flex flex-col items-center py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors",
                isActive ? "text-primary" : "text-gray-600"
              )}
              data-testid={testId}
            >
              <Icon className="w-5 h-5 mb-1" size={20} />
              <span className="text-xs">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
