import React from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';

const Charts = ({ history, data }) => {
  // Line Chart: Congestion trend
  const lineData = {
    labels: history.map((_, i) => `Update ${i + 1}`),
    datasets: [{
      label: 'Avg Congestion %',
      data: history.map(h => Math.round(h.reduce((sum, s) => sum + s.congestion, 0) / h.length)),
      borderColor: 'cyan',
      backgroundColor: 'rgba(0, 255, 255, 0.2)',
      fill: true
    }]
  };

  // Bar Chart: Top 3 busiest
  const sorted = [...data].sort((a, b) => b.vehicleCount - a.vehicleCount).slice(0, 3);
  const barData = {
    labels: sorted.map(s => s.name),
    datasets: [{
      label: 'Vehicle Count',
      data: sorted.map(s => s.vehicleCount),
      backgroundColor: ['red', 'orange', 'yellow']
    }]
  };

  // Pie Chart: Distribution
  const clear = data.filter(s => s.congestion < 30).length;
  const moderate = data.filter(s => s.congestion >= 30 && s.congestion <= 70).length;
  const crowded = data.filter(s => s.congestion > 70).length;
  const pieData = {
    labels: ['Clear', 'Moderate', 'Crowded'],
    datasets: [{
      data: [clear, moderate, crowded],
      backgroundColor: ['green', 'orange', 'red']
    }]
  };

  return (
    <div className="charts">
      <h2>Analytics</h2>
      <div className="chart-container">
        <div className="chart">
          <h3>Congestion Trend</h3>
          <Line data={lineData} />
        </div>
        <div className="chart">
          <h3>Top 3 Busiest Junctions</h3>
          <Bar data={barData} />
        </div>
        <div className="chart">
          <h3>Signal Distribution</h3>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
