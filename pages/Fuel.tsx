import React from 'react';
import Card from '../components/Card';
import { DUMMY_FUEL_DATA } from '../constants';
import { FuelIcon, AlertTriangleIcon } from '../components/icons';

const CircularProgress: React.FC<{ percentage: number }> = ({ percentage }) => {
  const radius = 60;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2}>
        <circle
          className="text-slate-700"
          stroke="currentColor"
          strokeWidth={stroke}
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          className="text-blue-500"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease-out' }}
          strokeLinecap="round"
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          transform={`rotate(-90 ${radius} ${radius})`}
        />
      </svg>
      <span className="absolute text-3xl font-bold text-white">
        {`${percentage}%`}
      </span>
    </div>
  );
};

const ConsumptionChart: React.FC<{ data: { date: string; consumed: number }[] }> = ({ data }) => {
    const maxConsumed = Math.max(...data.map(d => d.consumed));
    const minConsumed = Math.min(...data.map(d => d.consumed));
    const range = maxConsumed - minConsumed <= 0 ? 1 : maxConsumed - minConsumed;

    const getCoords = (d: {consumed: number}, i: number) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - ((d.consumed - minConsumed) / range) * 80 - 10;
      return {x, y};
    }

    const points = data.map((d, i) => {
        const {x, y} = getCoords(d, i);
        return `${x},${y}`;
    }).join(' ');
    
    const pointsWithBase = `${points} ${getCoords(data[data.length - 1], data.length - 1).x},100 0,100`;

    return (
        <div className="h-64 w-full">
            <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                 <defs>
                    <linearGradient id="consumptionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4"/>
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                    </linearGradient>
                    <clipPath id="consumptionClip">
                        <polygon points={pointsWithBase} />
                    </clipPath>
                </defs>
                <rect x="0" y="0" width="100" height="100" fill="url(#consumptionGradient)" clipPath="url(#consumptionClip)" />
                <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                />
            </svg>
            <div className="flex justify-between text-xs text-slate-400 mt-2 px-2">
                {data.map(d => <span key={d.date}>{d.date}</span>)}
            </div>
        </div>
    );
};

const Fuel: React.FC = () => {
  const { currentLevel, range, consumptionHistory } = DUMMY_FUEL_DATA;
  const isCritical = currentLevel < 20;

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Fuel Monitoring</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-white mb-4">Fuel Consumption Trends (L)</h2>
            <ConsumptionChart data={consumptionHistory} />
        </Card>
        
        <div className="space-y-6">
            <Card className="flex flex-col items-center justify-center">
                <h2 className="text-xl font-semibold mb-4 text-white">Current Fuel Level</h2>
                <CircularProgress percentage={currentLevel} />
                <p className="mt-4 text-lg text-slate-400">
                    Est. Range: <span className="font-bold text-white">{range} km</span>
                </p>
            </Card>

            <Card className={`${
                isCritical 
                    ? 'bg-red-900/40 border border-red-700' 
                    : 'bg-yellow-900/40 border border-yellow-700'
                }`}
            >
                 <div className="flex items-center">
                    <AlertTriangleIcon className={`w-8 h-8 mr-4 ${isCritical ? 'text-red-500' : 'text-yellow-500'}`}/>
                    <div>
                        <h2 className={`text-lg font-bold ${isCritical ? 'text-red-300' : 'text-yellow-300'}`}>
                            {isCritical ? 'Critical Fuel Level' : 'Low Fuel Alert'}
                        </h2>
                        <p className={`${isCritical ? 'text-red-400' : 'text-yellow-400'}`}>
                            {isCritical 
                                ? 'Immediate refueling is required. Ship range is critically low.' 
                                : 'Refuel needed in approximately 2 days.'
                            }
                        </p>
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Fuel;