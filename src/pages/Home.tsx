import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { base44 } from "@/lib/base44Client";
import { FamilyGoalBar } from "@/components/FamilyGoalBar";
import { TabNav } from "@/components/TabNav";
import { Settings } from "lucide-react";
import { PinModal } from "@/components/PinModal";
import { auth } from "@/firebase";

export function Home() {
  const [goal, setGoal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showPin, setShowPin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) return;

    const unsubscribe = base44.entities.FamilyGoal.subscribe((goals) => {
      const active = goals.find(g => g.is_active);
      if (active) setGoal(active);
      setLoading(false);
    }, "-updated_date", 1);

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen pb-24 font-sans">
      <header className="px-4 pt-6 pb-2 flex justify-between items-center sticky top-0 z-20">
        <h1 className="text-2xl font-black text-[#ff00ff] tracking-tighter shrink-0">
          Casita
        </h1>
        <button 
          onClick={() => setShowPin(true)}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-gray-100 bg-white shadow-sm hover:bg-gray-50 transition-all active:scale-95 shrink-0 ml-2"
        >
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.1em]">PARENT</span>
          <Settings className="w-4 h-4 text-gray-400" />
        </button>
      </header>

      <div className="px-4 mb-4">
        <FamilyGoalBar goal={goal} />
      </div>
      
      <main className="max-w-md mx-auto">
        {loading ? (
          <div className="flex items-center justify-center p-8">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <Outlet />
        )}
      </main>

      <TabNav />

      <PinModal 
        isOpen={showPin} 
        onClose={() => setShowPin(false)} 
        onSuccess={() => {
          setShowPin(false);
          navigate("/dashboard");
        }} 
      />
    </div>
  );
}
