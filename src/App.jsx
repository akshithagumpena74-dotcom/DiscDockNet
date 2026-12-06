import { useState } from "react";
import {
  Activity,
  Atom,
  BarChart3,
  Dna,
  FlaskConical,
  LayoutDashboard,
  Network,
  Microscope,
  Menu,
  X,
} from "lucide-react";

import Dashboard from "./components/Dashboard";
import ProteinExplorer from "./components/ProteinExplorer";
import CompoundAnalysis from "./components/CompoundAnalysis";
import InteractionAnalysis from "./components/InteractionAnalysis";
import ThreeDViewer from "./components/ThreeDViewer";
import NetworkAnalysis from "./components/NetworkAnalysis";
import { proteins } from "./data/dockingData";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedProtein, setSelectedProtein] = useState("ADAMTS5");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Protein Explorer", icon: Dna },
    { name: "Compound Analysis", icon: FlaskConical },
    { name: "Interaction Analysis", icon: Activity },
    { name: "3D Molecular Viewer", icon: Atom },
    { name: "Network Analysis", icon: Network },
  ];

  return (
    <div className="app">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Atom size={25} /></div>
          <div>
            <h2>DiscDockNet</h2>
            <span>IVDD Research Platform</span>
          </div>
          <button className="close-menu" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="status-dot" />
          <span>Research demo · 3 targets</span>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)}>
            <Menu size={22} />
          </button>
          <div className="breadcrumb">
            Research Platform <span>/</span> {activePage}
          </div>
          <div className="topbar-right">
            <span className="research-tag">IN SILICO STUDY</span>
            <div className="avatar">D</div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">MOLECULAR DOCKING & NETWORK ANALYSIS</div>
              <h1>{activePage}</h1>
              <p>
                Exploring nutraceutical compound interactions in
                intervertebral disc degeneration.
              </p>
            </div>
          </div>

     {activePage === "Dashboard" ? (
  <Dashboard
    selectedProtein={selectedProtein}
    setSelectedProtein={setSelectedProtein}
  />
) : activePage === "Protein Explorer" ? (
  <ProteinExplorer />
) : activePage === "Compound Analysis" ? (
  <CompoundAnalysis />
) : activePage === "Interaction Analysis" ? (
  <InteractionAnalysis />
) : activePage === "3D Molecular Viewer" ? (
  <ThreeDViewer />
) : activePage === "Network Analysis" ? (
  <NetworkAnalysis />
) : (  <div className="coming-soon">
    <Microscope size={35} />
    <h2>{activePage}</h2>
    <p>This research module is being prepared.</p>
    <button onClick={() => setActivePage("Dashboard")}>
      Return to Dashboard
    </button>
  </div>

)}
                      

          <footer>
            <span>DiscDockNet · IVDD Research Project</span>
            <span>Computational predictions · Not clinical evidence</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
