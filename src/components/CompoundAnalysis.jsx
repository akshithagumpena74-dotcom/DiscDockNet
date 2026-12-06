
import { useState } from "react";
import {
  FlaskConical,
  Leaf,
  Target,
  TrendingDown,
  Atom,
} from "lucide-react";

import {
  dockingData,
  proteins,
  compounds,
} from "../data/dockingData";

const compoundInfo = {
  Curcumin: {
    class: "Polyphenolic compound",
    source: "Turmeric",
    description:
      "A naturally occurring polyphenolic compound found in turmeric. It is widely investigated for its biological and molecular interactions.",
    interest: "Inflammation and oxidative-stress research",
  },
  Quercetin: {
    class: "Flavonoid · Flavonol",
    source: "Fruits and vegetables",
    description:
      "A plant-derived flavonoid found in many fruits and vegetables and studied for its antioxidant and anti-inflammatory properties.",
    interest: "Inflammatory signalling and cellular protection",
  },
  Resveratrol: {
    class: "Polyphenol · Stilbenoid",
    source: "Grapes and berries",
    description:
      "A naturally occurring stilbenoid polyphenol found in grapes and several other plants.",
    interest: "Inflammation and cellular stress pathways",
  },
  Melatonin: {
    class: "Indoleamine",
    source: "Produced in animals and also found in plants",
    description:
      "An indoleamine molecule involved in biological timing and studied in relation to oxidative stress and cellular processes.",
    interest: "Oxidative stress and inflammatory research",
  },
  Baicalein: {
    class: "Flavonoid · Flavone",
    source: "Scutellaria baicalensis",
    description:
      "A naturally occurring flavone found in the roots of Scutellaria baicalensis, investigated for its biological activities.",
    interest: "Inflammation and molecular interaction research",
  },
};

function CompoundAnalysis() {
  const [selectedCompound, setSelectedCompound] = useState("Curcumin");

  const profile = compoundInfo[selectedCompound];

  const compoundResults = dockingData
    .filter((item) => item.compound === selectedCompound)
    .sort((a, b) => a.energy - b.energy);

  const bestResult = compoundResults[0];

  const averageEnergy = (
    compoundResults.reduce((sum, item) => sum + item.energy, 0) /
    compoundResults.length
  ).toFixed(2);

  return (
    <div className="compound-analysis">

      <div className="compound-intro">
        <div className="compound-intro-icon">
          <FlaskConical size={25} />
        </div>
        <div>
          <h2>Nutraceutical Compound Library</h2>
          <p>
            Explore compound profiles and compare predicted docking
            scores against the selected IVDD-associated targets.
          </p>
        </div>
      </div>

      <div className="compound-selector">
        {compounds.map((compound) => (
          <button
            key={compound}
            className={`compound-tab ${
              selectedCompound === compound ? "selected" : ""
            }`}
            onClick={() => setSelectedCompound(compound)}
          >
            <Leaf size={15} />
            {compound}
          </button>
        ))}
      </div>

      <div className="compound-profile">
        <div className="compound-profile-heading">
          <div>
            <span className="detail-label">SELECTED COMPOUND</span>
            <h2>{selectedCompound}</h2>
            <span className="compound-class">{profile.class}</span>
          </div>
          <div className="compound-large-icon">
            <Atom size={32} />
          </div>
        </div>

        <div className="compound-description">
          <h3>Compound Overview</h3>
          <p>{profile.description}</p>
        </div>

        <div className="compound-meta">
          <div>
            <span>NATURAL SOURCE</span>
            <strong>{profile.source}</strong>
          </div>
          <div>
            <span>RESEARCH INTEREST</span>
            <strong>{profile.interest}</strong>
          </div>
        </div>
      </div>

      <div className="compound-stats">
        <div className="compound-stat">
          <div className="compound-stat-icon purple">
            <Target size={18} />
          </div>
          <span>Targets screened</span>
          <strong>{compoundResults.length}</strong>
        </div>

        <div className="compound-stat">
          <div className="compound-stat-icon blue">
            <TrendingDown size={18} />
          </div>
          <span>Best predicted score</span>
          <strong>{bestResult.energy.toFixed(2)}</strong>
          <small>kcal/mol</small>
        </div>

        <div className="compound-stat">
          <div className="compound-stat-icon green">
            <FlaskConical size={18} />
          </div>
          <span>Average score</span>
          <strong>{averageEnergy}</strong>
          <small>kcal/mol</small>
        </div>
      </div>

      <div className="compound-results">
        <div className="compound-results-heading">
          <div>
            <h3>Target-wise Docking Results</h3>
            <p>Best-of-10 runs · Lower predicted energy first</p>
          </div>
          <span className="unit-tag">kcal/mol</span>
        </div>

        {compoundResults.map((result, index) => (
          <div className="compound-result-row" key={result.protein}>
            <div className="compound-result-rank">
              {index + 1}
            </div>

            <div className="compound-result-info">
              <strong>{result.protein}</strong>
              <span>Selected run: {result.run}</span>
            </div>

            <div className="compound-result-energy">
              <strong>{result.energy.toFixed(2)}</strong>
              <span>kcal/mol</span>
            </div>

            {result.protein === bestResult.protein && (
              <span className="best-score-tag">Best score</span>
            )}
          </div>
        ))}
      </div>

      <div className="compound-caution">
        <strong>Scientific interpretation</strong>
        <p>
          Docking scores are computational predictions. A more negative
          score indicates a more favourable predicted binding score
          within this calculation; it does not establish biological
          activity, therapeutic effectiveness or clinical benefit.
        </p>
      </div>

    </div>
  );
}

export default CompoundAnalysis;
