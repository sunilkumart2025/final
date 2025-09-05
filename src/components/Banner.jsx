import React from 'react';

const Banner = ({ corridorActive, data }) => {
  const accidents = data.filter(s => s.accident);
  const accidentMessage = accidents.length > 0 ? `⚠️ Accident Reported on ${accidents[0].name}` : '';

  return (
    <div className="banner">
      <div className="status">✅ System Running in Automatic Mode</div>
      {corridorActive && <div className="alert">🚑 Ambulance Corridor Active</div>}
      {accidentMessage && <div className="alert">{accidentMessage}</div>}
    </div>
  );
};

export default Banner;
