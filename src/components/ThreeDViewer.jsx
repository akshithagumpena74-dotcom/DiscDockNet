
import { useEffect, useRef, useState } from "react";
import * as $3Dmol from "3dmol";
import interactionData from "../data/interactionData.json";

const proteins = ["MMP13", "MMP7", "ADAMTS5"];

const compounds = [
  "Curcumin",
  "Baicalein",
  "Resveratrol",
  "Melatonin",
  "Quercetin",
];
function getInteractions(protein, compound) {
  return interactionData
    .filter(
      (item) =>
        item.Protein === protein &&
        item.Compound === compound
    )
    .sort(
      (a, b) =>
        Number(a.Distance_A) - Number(b.Distance_A)
    );
}


const receptorFiles = {
  MMP13: "MMP13_receptor.pdbqt",
  MMP7: "MMP7_receptor.pdbqt",
  ADAMTS5: "ADAMTS5_receptor.pdbqt",
};

export default function ThreeDViewer() {
  const viewerRef = useRef(null);

  const [selectedProtein, setSelectedProtein] = useState("MMP13");
  const [selectedCompound, setSelectedCompound] = useState("Curcumin");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
const [selectedResidue, setSelectedResidue] = useState(null);

const proteinModelRef = useRef(null);
const viewerInstanceRef = useRef(null);
const nearbyResiduesRef = useRef([]);
const interactions = getInteractions(
  selectedProtein,
  selectedCompound
);

  function handleInteractionClick(residueNumber) {
    const model = proteinModelRef.current;
    const viewer = viewerInstanceRef.current;

    if (!model || !viewer) return;

    // Restore the previously selected residue to orange
    if (selectedResidue !== null) {
      model.setStyle(
        { resi: selectedResidue },
        {
          stick: {
            color: "#e5a45f",
            radius: 0.16,
          },
        },
        true
      );
    }

    // Highlight the newly selected residue in bright pink
    model.setStyle(
      { resi: residueNumber },
      {
        stick: {
          color: "#ff4fa3",
          radius: 0.24,
        },
      },
      true
    );

    viewer.render();
    setSelectedResidue(residueNumber);
  }


  useEffect(() => {
    let cancelled = false;
    let viewer = null;

    async function loadMolecule() {
      setLoading(true);
      setError("");

      try {
        const receptorPath =
  `${import.meta.env.BASE_URL}molecules/${receptorFiles[selectedProtein]}`;

const ligandPath =
  `${import.meta.env.BASE_URL}molecules/${selectedProtein}_${selectedCompound}.pdbqt`;
        const [receptorResponse, ligandResponse] = await Promise.all([
          fetch(receptorPath),
          fetch(ligandPath),
        ]);

        if (!receptorResponse.ok || !ligandResponse.ok) {
          throw new Error("Could not find the selected molecular files.");
        }

        const [receptorData, ligandData] = await Promise.all([
          receptorResponse.text(),
          ligandResponse.text(),
        ]);

        if (cancelled || !viewerRef.current) return;

        viewer = $3Dmol.createViewer(viewerRef.current, {
          backgroundColor: "#0b1020",
        });
viewerInstanceRef.current = viewer;

        const proteinModel = viewer.addModel(receptorData, "pdbqt");
proteinModelRef.current = proteinModel;
        const ligandModel = viewer.addModel(ligandData, "pdbqt");

        proteinModel.setStyle({}, {
          cartoon: {
            color: "spectrum",
            opacity: 0.9,
          },
        });

        ligandModel.setStyle({}, {
          stick: {
            colorscheme: "Jmol",
            radius: 0.22,
          },
        });

        // Identify protein residues within 4 Angstroms of the ligand
        const proteinAtoms = proteinModel.selectedAtoms({});
        const ligandAtoms = ligandModel.selectedAtoms({});
        const nearbyResidues = new Set();

        for (const proteinAtom of proteinAtoms) {
          for (const ligandAtom of ligandAtoms) {
            const dx = proteinAtom.x - ligandAtom.x;
            const dy = proteinAtom.y - ligandAtom.y;
            const dz = proteinAtom.z - ligandAtom.z;

            const distanceSquared =
              dx * dx + dy * dy + dz * dz;

            if (distanceSquared <= 16) {
              nearbyResidues.add(proteinAtom.resi);
              break;
            }
          }
        }

        // Highlight nearby residues while preserving the cartoon
        const pocketResidues = [...nearbyResidues].filter(
          (resi) => resi !== undefined
        );
nearbyResiduesRef.current = pocketResidues;
        if (pocketResidues.length > 0) {
          proteinModel.setStyle(
            { resi: pocketResidues },
            {
              stick: {
                color: "#e5a45f",
                radius: 0.16,
              },
            },
            true
          );
        }


        viewer.zoomTo();
        viewer.render();

        if (!cancelled) {
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load the molecular structure.");
          setLoading(false);
        }
      }
    }

    loadMolecule();

    return () => {
      cancelled = true;
      if (viewer) {
        viewer.clear();
      }
    };
  }, [selectedProtein, selectedCompound]);

  return (
    <div className="viewer-page">
      <div className="viewer-intro">
        <h2>3D Molecular Viewer</h2>
        <p>
          Explore the predicted docking poses of nutraceutical
          compounds against IVDD-associated protein targets.
        </p>
      </div>

      <div className="viewer-controls">
        <div className="viewer-control">
          <label>Protein Target</label>
          <select
            value={selectedProtein}
            onChange={(e) => setSelectedProtein(e.target.value)}
          >
            {proteins.map((protein) => (
              <option key={protein} value={protein}>
                {protein}
              </option>
            ))}
          </select>
        </div>

        <div className="viewer-control">
          <label>Nutraceutical Compound</label>
          <select
            value={selectedCompound}
            onChange={(e) => setSelectedCompound(e.target.value)}
          >
            {compounds.map((compound) => (
              <option key={compound} value={compound}>
                {compound}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="viewer-card">
        <div className="viewer-card-heading">
          <div>
            <h3>{selectedCompound} – {selectedProtein}</h3>
            <p>Predicted protein–ligand docking pose</p>
          </div>
          <span className="viewer-live-label">3D STRUCTURE</span>
        </div>

        <div className="molecule-canvas" ref={viewerRef}>
          {loading && (
            <div className="viewer-message">
              Loading molecular structure...
            </div>
          )}

          {error && (
            <div className="viewer-message viewer-error">
              {error}
            </div>
          )}
        </div>

        <div className="viewer-legend">
          <span>
            <i className="legend-protein" />
            Protein structure
          </span>
          <span>
            <i className="legend-ligand" />
            Selected ligand
          </span>
        </div>
      </div>

      <p className="viewer-note">
        Rotate: drag | Zoom: scroll | Move: right-click and drag.
        Docking poses represent computational predictions, not
        experimental confirmation of binding or biological efficacy.
      </p>

      <div className="interaction-panel">
        <div className="interaction-panel-heading">
          <div>
            <h3>Ligand–Protein Interactions</h3>
            <p>
              {selectedCompound} with {selectedProtein}
            </p>
          </div>
          <span>{interactions.length} records</span>
        </div>

        {interactions.length > 0 ? (
          <div className="interaction-table-wrapper">
            <table className="interaction-table">
              <thead>
                <tr>
                  <th>Residue</th>
                  <th>Protein Atom</th>
                  <th>Distance (Å)</th>
                  <th>Interaction Type</th>
                </tr>
              </thead>
              <tbody>
                {interactions.map((item, index) => (
                 <tr
  key={index}
  onClick={() => handleInteractionClick(item.Residue_Number)}
  className={
    selectedResidue === item.Residue_Number
      ? "selected-interaction-row"
      : "clickable-interaction-row"
  }
>
                    <td>
                      <strong>
                        {item.Residue} {item.Residue_Number}
                      </strong>
                    </td>
                    <td>{item.Protein_Atom}</td>
                    <td>{Number(item.Distance_A).toFixed(2)} Å</td>
                    <td>
                      <span className="interaction-type">
                        {item.Interaction_Category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-interactions">
            No recorded interaction entries for this combination.
          </p>
        )}
      </div>

    </div>
  );
}
