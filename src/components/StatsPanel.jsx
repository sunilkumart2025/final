import React from 'react';

const StatsPanel = ({ stats }) => {
  return (
    <div className="stats-panel">
      <h2>Real-Time Stats</h2>
      <div className="stats-grid">
        <div className="stat-item">
          <span className="icon">🚦</span>
          <div>
            <div className="value">{stats.totalSignals}</div>
            <div className="label">Total Signals Monitored</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="icon">🔴</span>
          <div>
            <div className="value">{stats.congestedSignals}</div>
            <div className="label">Congested Signals</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="icon">⚠️</span>
          <div>
            <div className="value">{stats.accidentsDetected}</div>
            <div className="label">Accidents Detected</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="icon">🚑</span>
          <div>
            <div className="value">{stats.ambulanceAlerts}</div>
            <div className="label">Ambulance Alerts Active</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="icon">🚗</span>
          <div>
            <div className="value">{stats.avgVehicleCount}</div>
            <div className="label">Avg. Vehicle Count</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
