
import { useState } from "react";
import { Dna, Search, Database, Microscope } from "lucide-react";

const proteinInfo = [
  {
    name: "MMP13",
    fullName: "Matrix Metalloproteinase 13",
    pdb: "2OW9",
    role: "Collagen degradation",
    function: "A matrix metalloproteinase associated with extracellular matrix breakdown. It can degrade collagen, an important structural component of intervertebral discs.",
    relevance: "Its collagen-degrading activity makes it relevant to the study of ECM deterioration in IVDD.",
    metal: "Catalytic zinc",
  },
  {
    name: "MMP7",
    fullName: "Matrix Metalloproteinase 7",
    pdb: "7WXX",
    role: "Extracellular matrix remodelling",
    function: "A member of the matrix metalloproteinase family involved in the breakdown and remodelling of extracellular matrix components.",
    relevance: "Its matrix-remodelling activity makes it a relevant target for investigating degenerative changes in disc tissue.",
    metal: "Catalytic zinc",
  },
  {
    name: "ADAMTS5",
    fullName: "A Disintegrin and Metalloproteinase with Thrombospondin Motifs 5",
    pdb: "6YJM",
    role: "Aggrecan degradation",
    function: "An extracellular metalloproteinase involved in aggrecan cleavage. Aggrecan contributes to hydration and load-bearing properties of intervertebral disc tissue.",
    relevance: "Aggrecan degradation is an important feature of extracellular matrix loss during IVDD.",
    metal: "Catalytic zinc",
  },
];

function ProteinExplorer() {
  const [selected, setSelected] = useState(proteinInfo[0]);
  const [search, setSearch] = useState("");

  const filtered = proteinInfo.filter((protein) =>
    `${protein.name} ${protein.fullName} ${protein.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="protein-explorer">
      <div className="explorer-intro">
        <div className="explorer-icon"><Dna size={25} /></div>
        <div>
          <h2>IVDD Protein Targets</h2>
          <p>Explore the three proteins included in the current docking study.</p>
        </div>
      </div>

      <div className="protein-search">
        <Search size={17} />
        <input
          placeholder="Search protein targets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="protein-layout">
        <div className="protein-list">
          {filtered.map((protein) => (
            <button
              key={protein.name}
              className={`protein-option ${
                selected.name === protein.name ? "selected" : ""
              }`}
              onClick={() => setSelected(protein)}
            >
              <div className="protein-option-icon"><Dna size={19} /></div>
              <div>
                <strong>{protein.name}</strong>
                <span>{protein.role}</span>
              </div>
            </button>
          ))}
          {filtered.length === 0 && <p>No matching proteins found.</p>}
        </div>

        <div className="protein-details">
          <div className="protein-detail-heading">
            <div>
              <span className="detail-label">SELECTED TARGET</span>
              <h2>{selected.name}</h2>
              <p>{selected.fullName}</p>
            </div>
            <div className="detail-dna"><Dna size={32} /></div>
          </div>

          <div className="protein-metadata">
            <div>
              <span>PDB STRUCTURE</span>
              <strong>{selected.pdb}</strong>
            </div>
            <div>
              <span>BIOLOGICAL ROLE</span>
              <strong>{selected.role}</strong>
            </div>
            <div>
              <span>CATALYTIC METAL</span>
              <strong>{selected.metal}</strong>
            </div>
          </div>

          <div className="protein-description">
            <h3><Microscope size={17} /> Biological Function</h3>
            <p>{selected.function}</p>
          </div>

          <div className="protein-description relevance">
            <h3><Database size={17} /> Relevance to IVDD</h3>
            <p>{selected.relevance}</p>
          </div>

          <div className="protein-footer">
            <span>Docking study target</span>
            <strong>5 compounds screened</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProteinExplorer;
