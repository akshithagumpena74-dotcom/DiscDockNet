
import { useMemo, useState } from "react";
import interactionData from "../data/interactionData.json";
import { Activity, Search, Filter, Atom } from "lucide-react";

function InteractionAnalysis() {
  const [selectedProtein, setSelectedProtein] = useState("All");
  const [selectedCompound, setSelectedCompound] = useState("All");
  const [search, setSearch] = useState("");

  const proteins = ["All", ...new Set(interactionData.map(x => x.Protein))];
  const compounds = ["All", ...new Set(interactionData.map(x => x.Compound))];

  const filteredData = useMemo(() => {
    return interactionData.filter(item => {
      const proteinMatch =
        selectedProtein === "All" || item.Protein === selectedProtein;

      const compoundMatch =
        selectedCompound === "All" || item.Compound === selectedCompound;

      const searchMatch =
        `${item.Residue} ${item.Residue_Number} ${item.Protein_Atom}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return proteinMatch && compoundMatch && searchMatch;
    }).sort((a, b) => Number(a.Distance_A) - Number(b.Distance_A));
  }, [selectedProtein, selectedCompound, search]);

  const contactCount = filteredData.filter(
    x => x.Interaction_Category === "Distance-based polar contact"
  ).length;

  const candidateCount = filteredData.filter(
   x => /hydrogen|h-bond/i.test(x.Interaction_Category || "")
  ).length;

  return (
    <div className="interaction-analysis">
      <div className="interaction-intro">
        <div className="interaction-icon">
          <Activity size={25} />
        </div>
        <div>
          <h2>Molecular Interaction Analysis</h2>
          <p>
            Explore residue-level contacts between nutraceutical compounds
            and IVDD-associated protein targets.
          </p>
        </div>
      </div>

      <div className="interaction-stats">
        <div className="interaction-stat">
          <span>Total Records</span>
          <strong>{filteredData.length}</strong>
        </div>
        <div className="interaction-stat">
          <span>Distance-based Polar Contacts</span>
          <strong>{contactCount}</strong>
        </div>
        <div className="interaction-stat">
          <span>Potential H-bond Candidates</span>
          <strong>{candidateCount}</strong>
        </div>
      </div>

      <div className="interaction-filters">
        <div className="interaction-filter">
          <label><Filter size={14} /> Protein Target</label>
          <select
            value={selectedProtein}
            onChange={e => setSelectedProtein(e.target.value)}
          >
            {proteins.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div className="interaction-filter">
          <label><Atom size={14} /> Compound</label>
          <select
            value={selectedCompound}
            onChange={e => setSelectedCompound(e.target.value)}
          >
            {compounds.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="interaction-search">
          <label><Search size={14} /> Search Residue / Atom</label>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="e.g. LEU, 176, NE2"
          />
        </div>
      </div>

      <div className="interaction-table-card">
        <div className="interaction-table-heading">
          <div>
            <h3>Interaction Records</h3>
            <p>Sorted by shortest distance first</p>
          </div>
          <span>{filteredData.length} records</span>
        </div>

        <div className="interaction-table-scroll">
          <table className="interaction-table">
            <thead>
              <tr>
                <th>Protein</th>
                <th>Compound</th>
                <th>Residue</th>
                <th>Residue No.</th>
                <th>Atom</th>
                <th>Distance (Å)</th>
                <th>Interaction Type</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr key={`${item.Protein}-${item.Compound}-${item.Residue}-${item.Residue_Number}-${item.Protein_Atom}-${index}`}>
                  <td><span className="protein-chip">{item.Protein}</span></td>
                  <td>{item.Compound}</td>
                  <td><strong>{item.Residue}</strong></td>
                  <td>{item.Residue_Number}</td>
                  <td>{item.Protein_Atom}</td>
                  <td className="distance-value">
                    {Number(item.Distance_A).toFixed(2)} Å
                  </td>
                  <td>
                    <span className="interaction-type">
                      {item.Interaction_Category}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-interactions">
                    No matching interaction records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="interaction-note">
        <strong>Interpretation note</strong>
        <p>
          Distance-based polar contacts are identified using spatial
          proximity. Potential hydrogen-bond candidates are not confirmed
          hydrogen bonds. Geometric validation, including donor–acceptor
          angles, is not established by this dataset.
        </p>
      </div>
    </div>
  );
}

export default InteractionAnalysis;
