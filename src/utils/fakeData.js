import { useState, useEffect } from 'react';

const signals = [
  'Guindy', 'Tambaram', 'Anna Nagar', 'T. Nagar', 'Velachery',
  'Adyar', 'Mylapore', 'Nungambakkam', 'Kodambakkam', 'Royapettah'
];

function generateSignalData() {
  return signals.map(name => {
    const congestion = Math.floor(Math.random() * 101);
    const vehicleCount = Math.floor(Math.random() * 201);
    const accident = Math.random() < 0.1; // 10% chance
    const ambulanceDetected = Math.random() < 0.05; // 5% chance
    let greenTime = 60;
    if (congestion > 70) greenTime = 90;
    else if (congestion < 30) greenTime = 30;
    const roadStatus = accident ? 'Partially Closed' : 'Open';
    const corridorActive = ambulanceDetected;
    return { name, congestion, vehicleCount, accident, ambulanceDetected, greenTime, roadStatus, corridorActive };
  });
}

export function useFakeData() {
  const [data, setData] = useState(generateSignalData());
  const [history, setHistory] = useState([generateSignalData()]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateSignalData();
      setData(newData);
      setHistory(prev => {
        const newHistory = [...prev, newData];
        return newHistory.length > 10 ? newHistory.slice(-10) : newHistory;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = {
    totalSignals: signals.length,
    congestedSignals: data.filter(s => s.congestion > 70).length,
    accidentsDetected: data.filter(s => s.accident).length,
    ambulanceAlerts: data.filter(s => s.ambulanceDetected).length,
    avgVehicleCount: Math.round(data.reduce((sum, s) => sum + s.vehicleCount, 0) / data.length)
  };

  const corridorActive = data.some(s => s.corridorActive);

  return { data, history, stats, corridorActive };
}
