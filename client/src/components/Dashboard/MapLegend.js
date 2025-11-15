import React, { useEffect } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';

const getColor = (eviScore) => {
    return eviScore > 80 ? '#d73027' :
           eviScore > 60 ? '#fc8d59' :
           eviScore > 40 ? '#fee08b' :
           eviScore > 20 ? '#d9ef8b' :
                           '#91cf60';
};

function MapLegend() {
  const map = useMap();

  useEffect(() => {
    const legend = L.control({ position: 'bottomright' });

    legend.onAdd = function (map) {
      const div = L.DomUtil.create('div', 'info legend');
      const grades = [0, 20, 40, 60, 80];
      const labels = ['<strong>EVI 점수</strong>'];
      
      div.style.backgroundColor = 'white';
      div.style.padding = '10px';
      div.style.borderRadius = '5px';
      div.style.boxShadow = '0 0 15px rgba(0,0,0,0.2)';

      for (let i = 0; i < grades.length; i++) {
        const from = grades[i];
        const to = grades[i + 1];
        labels.push(
          `<i style="background:${getColor(from + 1)}; width: 18px; height: 18px; float: left; margin-right: 8px; opacity: 0.7;"></i> ` +
          `${from}${to ? '&ndash;' + to : '+'}`
        );
      }
      div.innerHTML = labels.join('<br>');
      return div;
    };

    legend.addTo(map);

    return () => {
      legend.remove();
    };
  }, [map]);

  return null;
}

export default MapLegend;
