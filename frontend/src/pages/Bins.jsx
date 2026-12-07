import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { demoBins } from "../data/demoBins.js";
import StatusBadge from "../components/StatusBadge.jsx";

export default function Bins() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const rows = useMemo(() => demoBins.filter((bin) => {
    const matchesQuery = `${bin.id} ${bin.name} ${bin.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "All" || bin.status === filter);
  }), [query, filter]);

  return (
    <>
      <div className="page-intro"><div><p className="eyebrow">ASSET DIRECTORY</p><h2>Manage your bins</h2><p className="subtle">Search, review and organize registered waste bins.</p></div><button className="primary-button" onClick={() => alert("Add-bin form will be connected in the next development phase.")}><Plus size={17} /> Add new bin</button></div>
      <section className="panel">
        <div className="toolbar">
          <label className="search-box"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by bin ID, location or category..." /></label>
          <label className="filter-box"><SlidersHorizontal size={16} /><select value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>Available</option><option>Almost full</option><option>Full</option></select></label>
        </div>
        <div className="table-wrap">
          <table><thead><tr><th>BIN ID</th><th>LOCATION</th><th>CATEGORY</th><th>FILL LEVEL</th><th>STATUS</th><th>LAST UPDATE</th></tr></thead>
            <tbody>{rows.map((bin) => <tr key={bin.id}><td><strong>{bin.id}</strong></td><td>{bin.name}</td><td>{bin.category}</td><td><div className="table-capacity"><span>{bin.fill}%</span><div className="capacity-track"><div className={`capacity-fill ${bin.fill >= 90 ? "danger" : bin.fill >= 75 ? "warning" : ""}`} style={{ width: `${bin.fill}%` }} /></div></div></td><td><StatusBadge status={bin.status} /></td><td>{bin.updated}</td></tr>)}</tbody>
          </table>
          {rows.length === 0 && <div className="empty-state">No bins match your search.</div>}
        </div>
      </section>
    </>
  );
}
