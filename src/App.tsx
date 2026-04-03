import { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { auth, googleProvider, signInWithPopup, onAuthStateChanged } from "./firebase";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { ChoresTab } from "./components/ChoresTab";
import { RewardsTab } from "./components/RewardsTab";
import { CalendarTab } from "./components/CalendarTab";
import { seedData } from "./lib/base44Client";

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);

  const seededUsers = useRef<Set<string>>(new Set());

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
      
      if (currentUser && !seededUsers.current.has(currentUser.uid)) {
        seededUsers.current.add(currentUser.uid);
        try {
          await seedData(currentUser.uid);
        } catch (error) {
          console.error("Seeding failed:", error);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (loading || !isAuthReady) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#ff007f] border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(255,0,127,0.5)]" />
        <h1 className="text-3xl font-black text-[#ff007f] tracking-tighter drop-shadow-[0_0_8px_rgba(255,0,127,0.4)]">
          Casita
        </h1>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-primary rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg">
            <span className="text-3xl">🏠</span>
          </div>
          <h1 className="text-2xl font-black text-gray-900 mb-2">Welcome to Casita</h1>
          <p className="text-gray-500 mb-8">Sign in with Google to sync your family's chores, rewards, and calendar across all devices.</p>
          <button
            onClick={handleLogin}
            className="w-full py-3 px-4 bg-primary text-white font-black rounded-xl shadow-md hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
          >
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/calendar" replace />} />
        <Route element={<Home />}>
          <Route path="chores" element={<ChoresTab />} />
          <Route path="rewards" element={<RewardsTab />} />
          <Route path="calendar" element={<CalendarTab />} />
        </Route>
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
