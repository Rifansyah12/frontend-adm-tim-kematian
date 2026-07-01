import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import DashboardPage from "./pages/DashboardPage";
import AboutPage from "./pages/AboutPage";
import DeathCasesPage from "./pages/DeathCasesPage";
import AssignmentsPage from "./pages/AssignmentsPage";
import SOPChecklistPage from "./pages/SOPChecklistPage";
import SchedulePage from "./pages/SchedulePage";
import MembersPage from "./pages/MembersPage";
import ResidentsPage from "./pages/ResidentsPage";
import InventoryPage from "./pages/InventoryPage";
import FinancePage from "./pages/FinancePage";
import CompensationPage from "./pages/CompensationPage";
import LettersPage from "./pages/LettersPage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import DocumentationPage from "./pages/DocumentationPage";
import ReportsPage from "./pages/ReportsPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import NotificationsPage from "./pages/NotificationsPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location.pathname]);

  const handleToggleSidebar = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setSidebarOpen((open) => !open);
    } else {
      setMobileSidebarOpen((open) => !open);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        open={sidebarOpen}
        mobileOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      <main
        className={`min-h-screen transition-all duration-300 ${
          sidebarOpen ? "lg:ml-72" : "lg:ml-20"
        }`}>
        <div className="p-4 sm:p-6">
          <Topbar onToggleSidebar={handleToggleSidebar} />

          <div className="mt-6">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/death-cases" element={<DeathCasesPage />} />
              <Route path="/assignments" element={<AssignmentsPage />} />
              <Route path="/sop-checklist" element={<SOPChecklistPage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/members" element={<MembersPage />} />
              <Route path="/residents" element={<ResidentsPage />} />
              <Route path="/inventory" element={<InventoryPage />} />
              <Route path="/finance" element={<FinancePage />} />
              <Route path="/compensation" element={<CompensationPage />} />
              <Route path="/letters" element={<LettersPage />} />
              <Route path="/announcements" element={<AnnouncementsPage />} />
              <Route path="/documentation" element={<DocumentationPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
