
import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import UserDetailsModal from './UserDetailsModal';
import MapLegend from './MapLegend';

// EVI 점수에 따라 색상을 반환하는 함수
const getColor = (eviScore) => {
  return eviScore > 80 ? '#d73027' : // 매우 높음
         eviScore > 60 ? '#fc8d59' : // 높음
         eviScore > 40 ? '#fee08b' : // 보통
         eviScore > 20 ? '#d9ef8b' : // 낮음
                         '#91cf60';  // 매우 낮음
};

// 각 지역구 레이어와 라벨을 관리하는 컴포넌트
const RegionLayer = ({ region, style, onSelectRegion, handleOpenModal }) => {
  const [center, setCenter] = useState(null);
  const geoJsonRef = useRef();

  useEffect(() => {
    if (geoJsonRef.current) {
      const layer = geoJsonRef.current;
      const bounds = layer.getBounds();
      if (bounds.isValid()) {
        setCenter(bounds.getCenter());
      }
    }
  }, [region.geojson]);

  const labelIcon = L.divIcon({
    className: 'region-label',
    html: `<div>${region.name}</div>`,
    iconSize: [80, 20]
  });

  // GeoJSON 데이터가 없거나 유효하지 않으면 아무것도 렌더링하지 않음
  if (!region.geojson || !region.geojson.type) {
    return null;
  }

  return (
    <>
      <GeoJSON
        ref={geoJsonRef}
        key={region.code}
        data={region.geojson}
        style={style}
        onEachFeature={(feature, layer) => {
          layer.on({
            click: () => {
              onSelectRegion(region.code);
              if (region.eviScore > 60) {
                handleOpenModal(region.users);
              }
            },
            mouseover: (e) => e.target.setStyle({ weight: 5, color: '#666' }),
            mouseout: (e) => e.target.setStyle(style)
          });
          layer.bindTooltip(`${region.name}<br />EVI: ${region.eviScore.toFixed(2)}<br />${region.weather ? `${region.weather.status} ${region.weather.temperature.toFixed(1)}°C` : ''}`);
        }}
      />
      {center && (
        <Marker position={center} icon={labelIcon} interactive={false} />
      )}
    </>
  );
};


function EviHeatmap({ data, onSelectRegion }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState([]);

  const handleOpenModal = (users) => {
    setSelectedUsers(users);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedUsers([]);
  };

  const getStyle = (region) => {
    const isHeatwave = region.weather && region.weather.status === '폭염경보';
    return {
      fillColor: getColor(region.eviScore),
      weight: isHeatwave ? 4 : 2,
      opacity: 1,
      color: isHeatwave ? '#ff0000' : '#ffffff',
      dashArray: '3',
      fillOpacity: 0.7
    };
  };

  return (
    <>
      <style>{`
        .region-label {
          font-size: 12px;
          font-weight: bold;
          color: #333;
          text-shadow: 1px 1px 2px white, -1px -1px 2px white, 1px -1px 2px white, -1px 1px 2px white;
          text-align: center;
          line-height: 20px;
          pointer-events: none;
        }
      `}</style>
      <MapContainer center={[37.5665, 126.9780]} zoom={11.5} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        {data.map(region => (
          <RegionLayer
            key={region.code}
            region={region}
            style={getStyle(region)}
            onSelectRegion={onSelectRegion}
            handleOpenModal={handleOpenModal}
          />
        ))}
        <MapLegend />
      </MapContainer>
      <UserDetailsModal open={modalOpen} handleClose={handleCloseModal} users={selectedUsers} />
    </>
  );
}

export default EviHeatmap;

