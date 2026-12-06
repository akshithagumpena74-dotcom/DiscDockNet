
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  dockingData,
  proteins,
  compounds,
} from "../data/dockingData";

function Dashboard({ selectedProtein, setSelectedProtein }) {
  const proteinData = dockingData
    .filter((item) => item.protein === selectedProtein)
    .sort((a, b) => a.energy - b.energy);

  const bestResult = [...dockingData].sort(
    (a, b) => a.energy - b.energy
  )[0];

  const averageEnergy = (
    proteinData.reduce((sum, item) => sum + item.energy, 0) /
    proteinData.length
  ).toFixed(2);

  return (
    <div className="dashboard">

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span>Protein Targets</span>
            <span className="stat-icon purple">◈</span>
          </div>
          <h2>03</h2>
          <p>Selected IVDD targets</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Nutraceuticals</span>
            <span className="stat-icon blue">✧</span>
          </div>
          <h2>05</h2>
          <p>Candidate compounds</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Docking Results</span>
            <span className="stat-icon green">⌁</span>
          </div>
          <h2>15</h2>
          <p>Successful combinations</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Best Binding Score</span>
            <span className="stat-icon orange">⚡</span>
          </div>
          <h2>{bestResult.energy.toFixed(2)}</h2>
          <p>kcal/mol · {bestResult.compound}</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Docking Performance</h2>
          <p>Compare predicted binding energies across compounds.</p>
        </div>

        <select
          value={selectedProtein}
          onChange={(event) => setSelectedProtein(event.target.value)}
          className="protein-select"
        >
          {proteins.map((protein) => (
            <option key={protein} value={protein}>
              {protein}
            </option>
          ))}
        </select>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          <div>
            <h3>{selectedProtein} · Binding Energy</h3>
            <p>Best-of-10 docking runs for each compound</p>
          </div>
          <span className="unit-tag">kcal/mol</span>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={proteinData}
              margin={{ top: 15, right: 20, left: 5, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="compound"
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={["auto", 0]}
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={55}
              />
              <Tooltip
                formatter={(value) => [
                  `${Number(value).toFixed(2)} kcal/mol`,
                  "Binding energy",
                ]}
                contentStyle={{
                  background: "#171e2d",
                  border: "1px solid #303b50",
                  borderRadius: "10px",
                  color: "#fff",
                }}
              />
              <Bar
                dataKey="energy"
                fill="#8b7cf6"
                radius={[6, 6, 0, 0]}
                maxBarSize={65}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-note">
          More negative predicted binding energies indicate more favourable
          scores within this docking calculation; they do not establish
          biological efficacy.
        </p>
      </div>

      <div className="bottom-grid">
        <div className="panel">
          <h3>Compound Ranking</h3>
          <p className="panel-subtitle">
            {selectedProtein} · Lower energy first
          </p>

          {proteinData.map((item, index) => (
            <div className="ranking-row" key={item.compound}>
              <div className="rank-number">{index + 1}</div>
              <div className="rank-info">
                <strong>{item.compound}</strong>
                <span>Selected run: {item.run}</span>
              </div>
              <strong className="energy-value">
                {item.energy.toFixed(2)}
              </strong>
            </div>
          ))}
        </div>

        <div className="panel overview-panel">
          <h3>Research Overview</h3>
          <p className="panel-subtitle">Current computational study</p>

          <div className="overview-item">
            <span>Targets analysed</span>
            <strong>{proteins.length}</strong>
          </div>
          <div className="overview-item">
            <span>Compounds screened</span>
            <strong>{compounds.length}</strong>
          </div>
          <div className="overview-item">
            <span>Average score · {selectedProtein}</span>
            <strong>{averageEnergy}</strong>
          </div>

          <div className="overview-note">
            <strong>Study focus</strong>
            <p>
              Investigating potential nutraceutical interactions with
              IVDD-associated extracellular matrix degradation targets.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
