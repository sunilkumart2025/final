import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles/map.css';

const positions = {
  'Guindy': [13.0067, 80.2206],
  'Tambaram': [12.9249, 80.1000],
  'Anna Nagar': [13.0850, 80.2101],
  'T. Nagar': [13.0418, 80.2341],
  'Velachery': [12.9758, 80.2206],
  'Adyar': [13.0067, 80.2572],
  'Mylapore': [13.0368, 80.2676],
  'Nungambakkam': [13.0617, 80.2425],
  'Kodambakkam': [13.0521, 80.2255],
  'Royapettah': [13.0554, 80.2586]
};

const getIcon = (signal) => {
  let color = 'green';
  if (signal.congestion > 70) color = 'red';
  else if (signal.congestion > 30) color = 'orange';

  const iconHtml = `<div class="marker ${signal.corridorActive ? 'flashing' : ''}" style="background-color: ${color}"></div>`;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

const MapView = ({ data }) => {
  return (
    <MapContainer center={[13.0827, 80.2707]} zoom={12} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {data.map(signal => (
        <Marker key={signal.name} position={positions[signal.name]} icon={getIcon(signal)}>
          <Popup>
            <div>
              <h3>{signal.name}</h3>
              <p>Congestion: {signal.congestion}%</p>
              <p>Vehicles: {signal.vehicleCount}</p>
              <p>Status: {signal.roadStatus}</p>
              <p>Green Time: {signal.greenTime}s</p>
              {signal.corridorActive && <p>🚑 Ambulance Corridor Active</p>}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;
