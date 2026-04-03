import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Calendar, CheckSquare, Gift, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { PinModal } from "./PinModal";

export function TabNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [showPin, setShowPin] = useState(false);

  const tabs = [
    { name: "Calendar", path: "/calendar", icon: Calendar },
    { name: "Chores", path: "/chores", icon: CheckSquare },
    { name: "Rewards", path: "/rewards", icon: Gift },
  ];

  return (
    <>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-40">
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-full px-6 py-2 flex justify-around items-center h-16">
          {tabs.map((tab) => {
            const isActive = currentPath === tab.path || (currentPath === "/" && tab.path === "/calendar");
            const Icon = tab.icon;
            return (
              <Link
                key={tab.name}
                to={tab.path}
                className={cn(
                  "flex flex-col items-center justify-center space-y-1 transition-all duration-300",
                  isActive ? "text-primary scale-110" : "text-gray-400 hover:text-gray-600"
                )}
              >
                <div className={cn(
                  "p-2 rounded-full transition-all duration-300",
                  isActive && "bg-primary/10"
                )}>
                  <Icon className={cn("w-5 h-5", isActive && "fill-primary/20")} />
                </div>
                <span className={cn(
                  "text-[9px] font-black uppercase tracking-widest transition-opacity duration-300",
                  isActive ? "opacity-100" : "opacity-40"
                )}>
                  {tab.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      <PinModal 
        isOpen={showPin} 
        onClose={() => setShowPin(false)} 
        onSuccess={() => {
          setShowPin(false);
          navigate("/dashboard");
        }} 
      />
    </>
  );
}

