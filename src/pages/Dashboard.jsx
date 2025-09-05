import React from 'react';
import MapView from '../components/MapView';
import StatsPanel from '../components/StatsPanel';
import Charts from '../components/Charts';
import Banner from '../components/Banner';
import { useFakeData } from '../utils/fakeData';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { data, history, stats, corridorActive } = useFakeData();

  return (
    <div className="dashboard">
      <Banner corridorActive={corridorActive} data={data} />
      <div className="main-content">
        <div className="map-section">
          <MapView data={data} />
        </div>
        <div className="sidebar">
          <StatsPanel stats={stats} />
          <Charts history={history} data={data} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
