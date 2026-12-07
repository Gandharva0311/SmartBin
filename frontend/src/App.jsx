import { NavLink, Outlet, Route, Routes, useLocation } from "react-router-dom";
import {
  Activity, Bell, BrainCircuit, ChartNoAxesCombined, CircleHelp,
  LayoutDashboard, MapPinned, Recycle, Settings, Trash2, Users
} from "lucide-react";
import Overview from "./pages/Overview.jsx";
import Bins from "./pages/Bins.jsx";
import MapPage from "./pages/MapPage.jsx";
import WasteAI from "./pages/WasteAI.jsx";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/bins", label: "Bin management", icon: Trash2 },
  { to: "/map", label: "Live bin map", icon: MapPinned },
  { to: "/waste-ai", label: "AI waste guide", icon: BrainCircuit },
];

function Shell() {
  const location = useLocation();
  const pageTitle = navItems.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  )?.label || "Overview";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Recycle size={23} /></div>
          <div>
            <div className="brand-name">SmartBin</div>
            <div className="brand-caption">CITY WASTE INTELLIGENCE</div>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="nav-list">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="demo-card">
            <div className="demo-icon"><Activity size={17} /></div>
            <strong>Demo environment</strong>
            <p>Displayed bin levels are simulated for the hackathon prototype.</p>
          </div>
          <a className="nav-link muted-link" href="mailto:team@smartbin.demo">
            <CircleHelp size={18} /><span>Help & support</span>
          </a>
          <div className="profile">
            <div className="avatar">SA</div>
            <div><strong>SmartBin Admin</strong><small>Administrator</small></div>
            <Settings size={17} className="profile-settings" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <div className="breadcrumb">SmartBin <span>/</span> {pageTitle}</div>
            <h1>{pageTitle}</h1>
          </div>
          <div className="topbar-actions">
            <span className="system-status"><i /> Demo system online</span>
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /><b /></button>
            <div className="top-avatar">SA</div>
          </div>
        </header>
        <div className="page-content"><Outlet /></div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Overview />} />
        <Route path="/bins" element={<Bins />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/waste-ai" element={<WasteAI />} />
      </Route>
    </Routes>
  );
}
