
import React from "react";

const hubProteins = [
  { name: "IL6", connections: 14 },
  { name: "IL1B", connections: 14 },
  { name: "TNF", connections: 14 },
  { name: "MMP13", connections: 13 },
  { name: "NFKB1", connections: 12 },
  { name: "ACAN", connections: 12 },
  { name: "HIF1A", connections: 11 },
  { name: "SOX9", connections: 11 },
  { name: "SIRT1", connections: 11 },
  { name: "STAT3", connections: 10 },
  { name: "MMP7", connections: 9 },
  { name: "COL2A1", connections: 8 },
  { name: "ADAMTS5", connections: 8 },
  { name: "NLRP3", connections: 8 },
  { name: "LY96", connections: 6 },
  { name: "MMP19", connections: 3 },
];

const pathways = [
  {
    name: "NF-kappaB complex",
    genes: 5,
    fdr: "8.39 × 10⁻⁸",
    category: "Cellular component",
  },
  {
    name: "Matrix metalloproteinases",
    genes: 4,
    fdr: "5.03 × 10⁻⁷",
    category: "WikiPathways",
  },
  {
    name: "IL-17 signaling pathway",
    genes: 5,
    fdr: "5.11 × 10⁻⁷",
    category: "KEGG",
  },
  {
    name: "Toll-like receptor signaling",
    genes: 5,
    fdr: "5.70 × 10⁻⁷",
    category: "KEGG",
  },
  {
    name: "Extracellular matrix organization",
    genes: 7,
    fdr: "1.64 × 10⁻⁶",
    category: "Biological process",
  },
  {
    name: "Degradation of extracellular matrix",
    genes: 6,
    fdr: "2.17 × 10⁻⁶",
    category: "Reactome",
  },
  {
    name: "Inflammatory response",
    genes: 8,
    fdr: "4.08 × 10⁻⁶",
    category: "Biological process",
  },
  {
    name: "Extracellular matrix disassembly",
    genes: 4,
    fdr: "1.40 × 10⁻⁵",
    category: "Biological process",
  },
];

function NetworkAnalysis() {
  return (
    <div className="network-page">

      <div className="network-intro">
        <div>
          <h2>Protein–Protein Interaction Network</h2>
          <p>
            STRING-based functional association analysis of
            16 IVDD-related proteins.
          </p>
        </div>
        <span className="network-badge">High confidence · 0.700</span>
      </div>

      <div className="network-stats">
        <div className="network-stat-card">
          <span>Network proteins</span>
          <h2>16</h2>
          <small>Input proteins</small>
        </div>

        <div className="network-stat-card">
          <span>Observed edges</span>
          <h2>44</h2>
          <small>High-confidence links</small>
        </div>

        <div className="network-stat-card">
          <span>Average degree</span>
          <h2>5.5</h2>
          <small>Connections per protein</small>
        </div>

        <div className="network-stat-card">
          <span>Clustering coefficient</span>
          <h2>0.727</h2>
          <small>Local network clustering</small>
        </div>
      </div>

      <section className="network-panel">
        <div className="network-section-heading">
          <div>
            <h2>STRING Interaction Network</h2>
            <p>16 proteins · High-confidence score threshold: 0.700</p>
          </div>
        </div>

        <img
          src={`${import.meta.env.BASE_URL}ppi_network_0700.png`}
          alt="STRING protein interaction network of 16 IVDD-related proteins"
          className="ppi-network-image"
        />

        <p className="network-note">
          The network contains 44 observed interactions compared
          with 5 expected interactions by chance. PPI enrichment
          p-value: 1.68 × 10⁻²⁷.
        </p>
      </section>

      <section className="network-panel">
        <div className="network-section-heading">
          <div>
            <h2>Hub Protein Ranking</h2>
            <p>Ranked by number of network connections</p>
          </div>
        </div>

        <div className="hub-list">
          {hubProteins.map((protein, index) => (
            <div className="hub-row" key={protein.name}>
              <span className="hub-rank">{index + 1}</span>
              <span className="hub-name">{protein.name}</span>
              <div className="hub-bar-track">
                <div
                  className="hub-bar"
                  style={{
                    width: `${(protein.connections / 14) * 100}%`,
                  }}
                />
              </div>
              <strong>{protein.connections}</strong>
            </div>
          ))}
        </div>

        <p className="network-note">
          IL6, IL1B and TNF have the highest connectivity.
          MMP13 is also highly connected, with 13 network links.
        </p>
      </section>

      <section className="network-panel">
        <div className="network-section-heading">
          <div>
            <h2>GO / KEGG Functional Enrichment</h2>
            <p>
              Selected IVDD-relevant terms from the 16-protein
              enrichment analysis
            </p>
          </div>
        </div>

        <div className="pathway-table-wrapper">
          <table className="pathway-table">
            <thead>
              <tr>
                <th>Enriched term</th>
                <th>Category</th>
                <th>Genes</th>
                <th>FDR</th>
              </tr>
            </thead>
            <tbody>
              {pathways.map((pathway) => (
                <tr key={pathway.name}>
                  <td>{pathway.name}</td>
                  <td>{pathway.category}</td>
                  <td>{pathway.genes}</td>
                  <td>{pathway.fdr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="network-disclaimer">
        <strong>Research interpretation</strong>
        <p>
          STRING represents known and predicted functional
          associations; an edge does not necessarily indicate
          direct physical binding. Enrichment identifies
          statistically overrepresented terms and does not
          establish pathway activation or clinical efficacy.
        </p>
      </div>

    </div>
  );
}

export default NetworkAnalysis;
