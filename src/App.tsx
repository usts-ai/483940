import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
      <Sidebar
        open={sidebarOpen}
        activeSection={activeSection}
        onNavigate={(section) => setActiveSection(section)}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1">
          <Dashboard />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
