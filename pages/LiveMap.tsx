import React from 'react';
import Card from '../components/Card';
import { ShipIcon } from '../components/icons';

const LegendItem: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex items-center">
    <span className={`w-4 h-4 rounded-full mr-2`} style={{ backgroundColor: color }}></span>
    <span>{label}</span>
  </div>
);

const LiveMap: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Live Map View</h1>
      <Card className="p-0 overflow-hidden" style={{height: '75vh'}}>
        <div className="relative w-full h-full">
          {/* Map Image Placeholder */}
          <img 
            src="https://images.unsplash.com/photo-1604355038810-01d78546b351?q=80&w=1600&auto=format&fit=crop" 
            alt="World Map" 
            className="w-full h-full object-cover filter brightness-50"
          />

          {/* Simulated Ship Marker */}
          <div className="absolute" style={{ top: '50%', left: '51%' }}>
             <div className="relative animate-pulse">
                <ShipIcon className="w-10 h-10 text-white transform -rotate-45" style={{ filter: 'drop-shadow(0 0 5px rgba(0,0,0,0.9))' }} />
             </div>
          </div>

           {/* Simulated Route Polylines (using SVG) */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1600 900" preserveAspectRatio="none">
            {/* Shortest Route (Blue) */}
            <path d="M 400 600 Q 700 300 820 450 T 1200 500" stroke="#3b82f6" strokeWidth="4" fill="none" strokeDasharray="10 5" />
            {/* Fuel-efficient Route (Yellow) */}
            <path d="M 400 600 C 600 700, 900 650, 1200 500" stroke="#f59e0b" strokeWidth="4" fill="none" />
            {/* Safe Route (Green) */}
            <path d="M 400 600 C 550 500, 950 350, 1200 500" stroke="#22c55e" strokeWidth="4" fill="none" />
          </svg>

          {/* Legend */}
          <div className="absolute top-4 right-4 bg-[#131823]/80 backdrop-blur-sm text-white p-4 rounded-lg shadow-lg border border-slate-700/50">
            <h3 className="font-bold mb-2 text-lg">Route Legend</h3>
            <div className="space-y-2">
              <LegendItem color="#3b82f6" label="Shortest Route" />
              <LegendItem color="#f59e0b" label="Fuel-efficient" />
              <LegendItem color="#22c55e" label="Safe Route" />
            </div>
          </div>

        </div>
      </Card>
    </div>
  );
};

export default LiveMap;