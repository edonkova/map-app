import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// 1. Този малък "невидим" помощник мести камерата на картата
function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      // Караме картата да "прелети" (flyTo) до новите координати плавно
      map.flyTo(center, 15, { animate: true, duration: 2 });
    }
  }, [center, map]);
  return null;
}

export default function App() {
  // 2. Тук пазим координатите. Започваме от София по подразбиране.
  const [position, setPosition] = useState([42.6977, 23.3219]);
  const [hasLocation, setHasLocation] = useState(false);

  // 3. Тази функция се изпълнява автоматично при отваряне на приложението
  useEffect(() => {
    if ("geolocation" in navigator) {
      // Питаме браузъра за локацията
      navigator.geolocation.getCurrentPosition(
        (loc) => {
          // Ако потребителят натисне "Allow", запазваме реалните координати
          setPosition([loc.coords.latitude, loc.coords.longitude]);
          setHasLocation(true);
        },
        (error) => {
          console.error("Достъпът до локация е отказан.", error);
        }
      );
    }
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', fontFamily: 'sans-serif' }}>
      
      <MapContainer 
        center={position} 
        zoom={14} 
        style={{ width: '100%', height: '100%', zIndex: 1 }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />
        {/* Добавяме помощника, който слуша за смяна на локацията */}
        <MapController center={position} />
      </MapContainer>

      {/* Стикер Аватар (Сега стои точно в центъра на екрана/локацията ти) */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 1000,
        width: '70px',
        height: '70px',
        borderRadius: '50%',
        border: hasLocation ? '4px solid #4f46e5' : '4px solid white', // Светва в цвят, ако те е намерил
        boxShadow: '0 15px 30px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        backgroundColor: '#eee',
        transition: 'all 0.5s ease'
      }}>
        <img 
          src="https://i.pravatar.cc/150?img=32" 
          alt="Потребител" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      {/* Плаващо стъклено меню */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: '85%',
        maxWidth: '350px',
        background: 'rgba(255, 255, 255, 0.7)', 
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        borderRadius: '40px',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)'
      }}>
        <span style={{ color: '#111', fontWeight: '900', fontSize: '18px', letterSpacing: '-0.5px' }}>
          {/* Текстът се променя автоматично, когато те намери */}
          {hasLocation ? 'ТВОЯТ РАДАР' : 'ТЪРСЕНЕ...'}
        </span>
        <button style={{
          background: '#4f46e5',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '30px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)'
        }}>
          + Connect
        </button>
      </div>

    </div>
  );
}