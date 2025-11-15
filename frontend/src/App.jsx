import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, createContext, useEffect } from "react";
import Navbar from "./components/Navbar";
import WalletPass from "./pages/WalletPass";
import API from "./api/api";
import Setup from "./pages/Setup";


// Pages
import Home from "./pages/Home";
import CardsList from "./pages/CardsList";
import CardDetails from "./pages/CardDetails";
import ConsentPage from "./pages/ConsentPage";
import AuditLogs from "./pages/AuditLogs";
import NotFound from "./pages/NotFound";

// Global Context
export const AppContext = createContext();

export default function App() {
  const [user, setUser] = useState({
  name: "",
  badge: "Bronze",
});


  const [cards, setCards] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  // ⭐ FETCH CARDS FROM BACKEND
  useEffect(() => {
    API.get("/cards")
      .then((res) => {
        console.log("Loaded cards:", res.data);
        setCards(res.data);
      })
      .catch((err) => console.error("Error loading cards", err));
  }, []);

  const addAuditEntry = (entry) => {
    setAuditLogs((prev) => [
      ...prev,
      { id: Date.now(), timestamp: new Date().toISOString(), ...entry },
    ]);
  };

  return (
    <AppContext.Provider value={{ user, setUser, cards, setCards, auditLogs, addAuditEntry }}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <main className="px-4 py-6 container mx-auto">
            <Routes>
              <Route path="/setup" element={<Setup />} />
              <Route path="/" element={<Home />} />
              <Route path="/cards" element={<CardsList />} />
              <Route path="/cards/:id" element={<CardDetails />} />
              <Route path="/consent/:id" element={<ConsentPage />} />
              <Route path="/audit-logs" element={<AuditLogs />} />
              <Route path="/wallet" element={<WalletPass />} />
              <Route path="*" element={<NotFound />} />
            </Routes>


          </main>
        </div>
      </Router>
    </AppContext.Provider>
  );
}
