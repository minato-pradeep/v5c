import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, TrendingUp } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix broken default marker icons in Vite builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
});

// Fly to location when active district changes
const FlyTo = ({ coordinates }) => {
  const map = useMap();
  useEffect(() => {
    if (coordinates) {
      map.flyTo([coordinates.lat, coordinates.lng], 13, { duration: 1.2 });
    }
  }, [coordinates, map]);
  return null;
};

// Custom gold / white marker icon
const createIcon = (isActive) =>
  L.divIcon({
    className: '',
    html: `<div style="
      width: ${isActive ? '20px' : '14px'};
      height: ${isActive ? '20px' : '14px'};
      border-radius: 50%;
      background: ${isActive ? '#EDB634' : '#ffffff'};
      border: 3px solid #0B1A2E;
      box-shadow: 0 2px 8px rgba(0,0,0,0.6);
      transition: all 0.3s;
    "></div>`,
    iconSize: [isActive ? 20 : 14, isActive ? 20 : 14],
    iconAnchor: [isActive ? 10 : 7, isActive ? 10 : 7],
  });

const DEFAULT_DISTRICTS = [
  {
    id: 0,
    name: 'DUBAI MARINA',
    description: 'Premium waterfront living and high-rises.',
    features: ['High Rental Yields', 'Waterfront Living', 'Global Connectivity', 'Luxury Amenities'],
    stat: '8.5%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 25.0805, lng: 55.1403 },
  },
  {
    id: 1,
    name: 'PALM JUMEIRAH',
    description: 'World-famous island luxury destination.',
    features: ['Iconic Location', 'Beach Access', '5-Star Hotels', 'Exclusive Villas'],
    stat: '7.8%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 25.1124, lng: 55.1390 },
  },
  {
    id: 2,
    name: 'EXPO CITY',
    description: 'Legacy of innovation and future development hub.',
    features: ['Future Growth', 'Innovation Hub', 'Smart City', 'Investment Hotspot'],
    stat: '9.2%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 24.9622, lng: 55.1542 },
  },
  {
    id: 3,
    name: 'JVC',
    description: 'Vibrant family community with high yields.',
    features: ['Family Friendly', 'Affordable Luxury', 'High Yields', 'Growing Community'],
    stat: '8.9%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 25.0450, lng: 55.2062 },
  },
  {
    id: 4,
    name: 'DUBAI HILLS',
    description: 'The green heart of Dubai with elite estates.',
    features: ['Golf Course', 'Green Spaces', 'Elite Estates', 'Premium Living'],
    stat: '7.5%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 25.1118, lng: 55.2536 },
  },
  {
    id: 5,
    name: 'DOWNTOWN DUBAI',
    description: 'The heart of the city, home to Burj Khalifa.',
    features: ['Burj Khalifa', 'Dubai Mall', 'Prime Location', 'Luxury Living'],
    stat: '7.2%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 25.1972, lng: 55.2744 },
  },
  {
    id: 6,
    name: 'BUSINESS BAY',
    description: 'The corporate and professional nerve center.',
    features: ['Business Hub', 'High Demand', 'Canal Views', 'Modern Towers'],
    stat: '8.1%',
    statLabel: 'Avg. ROI',
    coordinates: { lat: 25.1837, lng: 55.2666 },
  },
];

const LocationIntelligenceSection = ({ content }) => {
  const districts = content?.districts || DEFAULT_DISTRICTS;
  const [activeDistrict, setActiveDistrict] = useState(0);
  const active = districts[activeDistrict];

  return (
    <section className="relative py-20 overflow-hidden bg-[#0B1A2E]">
      <div className="container mx-auto px-6 md:px-12 lg:px-24">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white leading-snug tracking-tighter mb-4">
            {content?.locationIntelTitle?.split(' ')[0]}{' '}
            <span className="text-[#EDB634]">
              {content?.locationIntelTitle?.split(' ').slice(1).join(' ') || 'Intelligence'}
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto font-sans">
            {content?.locationIntelDesc || "Explore Dubai's most sought-after districts and discover investment opportunities"}
          </p>
        </motion.div>

        {/* Map + Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[600px] rounded-2xl overflow-hidden border border-[#EDB634]/20"
        >
          {/* Leaflet Map */}
          <MapContainer
            center={[25.1124, 55.2003]}
            zoom={11}
            scrollWheelZoom={false}
            zoomControl={true}
            className="w-full h-full"
            style={{ background: '#0a1929' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            <FlyTo coordinates={active?.coordinates} />

            {districts.map((district, idx) => (
              district.coordinates && (
                <Marker
                  key={district.id ?? idx}
                  position={[district.coordinates.lat, district.coordinates.lng]}
                  icon={createIcon(idx === activeDistrict)}
                  eventHandlers={{ click: () => setActiveDistrict(idx) }}
                />
              )
            ))}
          </MapContainer>

          {/* Floating Info Card */}
          <div className="absolute top-6 right-6 w-[360px] max-h-[calc(100%-3rem)] overflow-y-auto z-[1000]">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={activeDistrict}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-[#0D1F35] to-[#0B1A2E] rounded-xl p-7 border border-[#EDB634]/20 shadow-2xl backdrop-blur-sm"
                >
                  {/* District Name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#EDB634]/10 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#EDB634]" />
                    </div>
                    <h3 className="text-xl font-bold text-white leading-tight">{active.name}</h3>
                  </div>

                  {/* Description */}
                  <p className="text-white/70 text-sm mb-5 leading-relaxed font-sans">
                    {active.description}
                  </p>

                  {/* Features */}
                  <div className="mb-5">
                    <h4 className="text-xs font-semibold text-[#EDB634] mb-3 uppercase tracking-wider">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {active.features?.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-[#EDB634] rounded-full shrink-0" />
                          <span className="text-white/70 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stat Box */}
                  <div className="bg-black/30 rounded-lg p-4 border border-[#EDB634]/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs text-white/50 uppercase tracking-wider mb-1">
                          {active.statLabel}
                        </div>
                        <div className="text-3xl font-bold text-[#EDB634]">{active.stat}</div>
                      </div>
                      <div className="w-10 h-10 bg-[#EDB634]/10 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#EDB634]" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* District selector pills at bottom */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] flex gap-2 flex-wrap justify-center px-4 max-w-[90%]">
            {districts.map((district, idx) => (
              <button
                key={district.id ?? idx}
                onClick={() => setActiveDistrict(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all border ${
                  idx === activeDistrict
                    ? 'bg-[#EDB634] text-black border-[#EDB634]'
                    : 'bg-black/60 text-white/70 border-white/20 hover:border-[#EDB634]/60'
                }`}
              >
                {district.name}
              </button>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default LocationIntelligenceSection;
