import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
        }
        else {
            setMobileSidebarOpen((open) => !open);
        }
    };
    return (_jsxs("div", { className: "min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100", children: [_jsx(Sidebar, { open: sidebarOpen, mobileOpen: mobileSidebarOpen, onClose: () => setMobileSidebarOpen(false) }), _jsx("main", { className: `min-h-screen transition-all duration-300 ${sidebarOpen ? "lg:ml-72" : "lg:ml-20"}`, children: _jsxs("div", { className: "p-4 sm:p-6", children: [_jsx(Topbar, { onToggleSidebar: handleToggleSidebar }), _jsx("div", { className: "mt-6", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(DashboardPage, {}) }), _jsx(Route, { path: "/about", element: _jsx(AboutPage, {}) }), _jsx(Route, { path: "/death-cases", element: _jsx(DeathCasesPage, {}) }), _jsx(Route, { path: "/assignments", element: _jsx(AssignmentsPage, {}) }), _jsx(Route, { path: "/sop-checklist", element: _jsx(SOPChecklistPage, {}) }), _jsx(Route, { path: "/schedule", element: _jsx(SchedulePage, {}) }), _jsx(Route, { path: "/members", element: _jsx(MembersPage, {}) }), _jsx(Route, { path: "/residents", element: _jsx(ResidentsPage, {}) }), _jsx(Route, { path: "/inventory", element: _jsx(InventoryPage, {}) }), _jsx(Route, { path: "/finance", element: _jsx(FinancePage, {}) }), _jsx(Route, { path: "/compensation", element: _jsx(CompensationPage, {}) }), _jsx(Route, { path: "/letters", element: _jsx(LettersPage, {}) }), _jsx(Route, { path: "/announcements", element: _jsx(AnnouncementsPage, {}) }), _jsx(Route, { path: "/documentation", element: _jsx(DocumentationPage, {}) }), _jsx(Route, { path: "/reports", element: _jsx(ReportsPage, {}) }), _jsx(Route, { path: "/users", element: _jsx(UsersPage, {}) }), _jsx(Route, { path: "/settings", element: _jsx(SettingsPage, {}) }), _jsx(Route, { path: "/notifications", element: _jsx(NotificationsPage, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFoundPage, {}) })] }) })] }) })] }));
}
export default App;
