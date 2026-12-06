export const compounds = [
  "Curcumin",
  "Quercetin",
  "Resveratrol",
  "Melatonin",
  "Baicalein",
];

export const proteins = ["ADAMTS5", "MMP13", "MMP7"];

export const dockingData = [
  { protein: "MMP13", compound: "Curcumin", energy: -10.10, run: 1 },
  { protein: "MMP13", compound: "Baicalein", energy: -9.91, run: 4 },
  { protein: "MMP13", compound: "Resveratrol", energy: -9.36, run: 10 },
  { protein: "MMP13", compound: "Melatonin", energy: -9.00, run: 6 },
  { protein: "MMP13", compound: "Quercetin", energy: -8.90, run: 7 },

  { protein: "MMP7", compound: "Curcumin", energy: -8.58, run: 7 },
  { protein: "MMP7", compound: "Quercetin", energy: -8.48, run: 8 },
  { protein: "MMP7", compound: "Baicalein", energy: -8.11, run: 7 },
  { protein: "MMP7", compound: "Melatonin", energy: -6.53, run: 1 },
  { protein: "MMP7", compound: "Resveratrol", energy: -5.95, run: 7 },

  { protein: "ADAMTS5", compound: "Curcumin", energy: -10.47, run: 9 },
  { protein: "ADAMTS5", compound: "Quercetin", energy: -10.18, run: 6 },
  { protein: "ADAMTS5", compound: "Baicalein", energy: -9.90, run: 8 },
  { protein: "ADAMTS5", compound: "Resveratrol", energy: -7.86, run: 10 },
  { protein: "ADAMTS5", compound: "Melatonin", energy: -7.50, run: 6 },
];