import React, { useState, useEffect } from 'react';
import SouthAmericaMap from './SouthAmericaMap';
import UserStats from './UserStats';

interface City {
  name: string;
  x: string;
  y: string;
}

// A representative list of major cities in South America with approximate coordinates for the map.
const ALL_CITIES: City[] = [
  { name: 'Caracas', x: '45', y: '22' },
  { name: 'Bogotá', x: '35', y: '28' },
  { name: 'Quito', x: '25', y: '36' },
  { name: 'Lima', x: '28', y: '50' },
  { name: 'La Paz', x: '40', y: '55' },
  { name: 'Santiago', x: '35', y: '75' },
  { name: 'Buenos Aires', x: '52', y: '78' },
  { name: 'Montevideo', x: '58', y: '80' },
  { name: 'Asunción', x: '55', y: '65' },
  { name: 'São Paulo', x: '70', y: '62' },
  { name: 'Rio de Janeiro', x: '78', y: '60' },
  { name: 'Brasília', x: '68', y: '54' },
  { name: 'Salvador', x: '82', y: '50' },
  { name: 'Manaus', x: '55', y: '38' },
];

const PresenceMap: React.FC = () => {
  const [activeCities, setActiveCities] = useState<City[]>([]);

  useEffect(() => {
    // Set initial active cities
    const shuffled = [...ALL_CITIES].sort(() => 0.5 - Math.random());
    setActiveCities(shuffled.slice(0, Math.floor(ALL_CITIES.length * 0.7)));

    // Periodically update active cities to simulate live presence
    const interval = setInterval(() => {
      const shuffled = [...ALL_CITIES].sort(() => 0.5 - Math.random());
      // Randomly select between 5 and 10 cities to show as active
      const newCityCount = Math.floor(Math.random() * 6) + 5;
      setActiveCities(shuffled.slice(0, newCityCount));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg relative h-96 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-70">
        <SouthAmericaMap cities={activeCities} />
      </div>
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          <h3 className="text-lg font-semibold text-white">Live User Presence</h3>
          <p className="text-sm text-gray-400">Active users across the continent.</p>
        </div>
        <div className="mt-auto">
          <UserStats />
        </div>
      </div>
    </div>
  );
};

export default PresenceMap;
