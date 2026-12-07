import { Activity, AlertTriangle, CheckCircle2, ClipboardList, ArrowUpRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { demoBins } from "../data/demoBins.js";

export default function Overview() {
  const full = demoBins.filter((bin) => bin.fill >= 90).length;
  const near = demoBins.filter((bin) => bin.fill >= 75 && bin.fill < 90).length;
  const available = demoBins.length - full - near;

  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">CITY OPERATIONS CENTER</p>
          <h2>Good morning, Admin <span>✦</span></h2>
          <p className="subtle">Here’s your waste management snapshot for today.</p>
        </div>
        <div className="date-chip"><Activity size={16} /> Demo data · Live simulation</div>
      </section>

      <section className="stats-grid">
        <StatCard label="Registered bins" value={demoBins.length.toString().padStart(2, "0")} change="Across demo locations" icon={ClipboardList} tone="green" />
        <StatCard label="Available" value={available.toString().padStart(2, "0")} change="Below 75% capacity" icon={CheckCircle2} tone="blue" />
        <StatCard label="Almost full" value={near.toString().padStart(2, "0")} change="Needs attention soon" icon={Activity} tone="amber" />
        <StatCard label="Full bins" value={full.toString().padStart(2, "0")} change="Collection recommended" icon={AlertTriangle} tone="red" />
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="panel-heading">
            <div><h3>Bin status overview</h3><p>Capacity distribution across demo bins</p></div>
            <Link to="/bins" className="text-link">View all <ArrowUpRight size={15} /></Link>
          </div>
          <div className="capacity-list">
            {demoBins.slice(0, 4).map((bin) => (
              <div className="capacity-row" key={bin.id}>
                <div className="capacity-info"><strong>{bin.name}</strong><span>{bin.id} · {bin.category}</span></div>
                <div className="capacity-right">
                  <div className="capacity-track"><div className={`capacity-fill ${bin.fill >= 90 ? "danger" : bin.fill >= 75 ? "warning" : ""}`} style={{ width: `${bin.fill}%` }} /></div>
                  <strong>{bin.fill}%</strong>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel alert-panel">
          <div className="panel-heading"><div><h3>Needs attention</h3><p>Bins requiring collection review</p></div><span className="alert-count">{full + near}</span></div>
          {demoBins.filter((bin) => bin.fill >= 75).map((bin) => (
            <div className="alert-row" key={bin.id}>
              <div className="alert-symbol"><AlertTriangle size={17} /></div>
              <div className="alert-copy"><strong>{bin.id} · {bin.name}</strong><span>{bin.fill}% capacity</span></div>
              <StatusBadge status={bin.status} />
            </div>
          ))}
          <Link to="/bins" className="panel-footer-link">Review bin status <ArrowRight size={15} /></Link>
        </article>
      </section>

      <section className="panel table-panel">
        <div className="panel-heading">
          <div><h3>Recently monitored bins</h3><p>Latest simulated bin records</p></div>
          <Link to="/map" className="text-link">Open map <ArrowUpRight size={15} /></Link>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>BIN ID</th><th>LOCATION</th><th>WASTE TYPE</th><th>FILL LEVEL</th><th>STATUS</th><th>UPDATED</th></tr></thead>
            <tbody>
              {demoBins.slice(0, 5).map((bin) => (
                <tr key={bin.id}>
                  <td><strong>{bin.id}</strong></td><td>{bin.name}</td><td>{bin.category}</td>
                  <td><strong>{bin.fill}%</strong></td><td><StatusBadge status={bin.status} /></td><td>{bin.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p className="demo-note">ⓘ All figures and bin locations shown here are sample data for the SmartBin hackathon prototype.</p>
    </>
  );
}
