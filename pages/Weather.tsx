import React from 'react';
import Card from '../components/Card';
import { DUMMY_WEATHER_DATA } from '../constants';
import { WindIcon, WavesIcon, CloudRainIcon } from '../components/icons';

const InfoCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string | number;
  unit: string;
}> = ({ icon, label, value, unit }) => (
  <Card>
    <div className="flex items-center text-slate-400">
      {icon}
      <h2 className="text-lg font-semibold ml-2">{label}</h2>
    </div>
    <div className="mt-4 text-center">
      <p className="text-4xl font-bold text-white">{value}</p>
      <p className="text-slate-400">{unit}</p>
    </div>
  </Card>
);

const ForecastChart: React.FC<{ data: { time: string; temp: number }[] }> = ({ data }) => {
    const maxTemp = Math.max(...data.map(d => d.temp));
    const minTemp = Math.min(...data.map(d => d.temp));
    const tempRange = maxTemp - minTemp <= 0 ? 1 : maxTemp - minTemp;

    const getCoords = (d: {temp: number}, i: number) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - ((d.temp - minTemp) / tempRange) * 80 - 10; // 10% padding top/bottom
        return {x, y};
    };

    const points = data.map((d, i) => {
        const {x, y} = getCoords(d, i);
        return `${x},${y}`;
    }).join(' ');

    const pointsWithBase = `${points} ${getCoords(data[data.length - 1], data.length - 1).x},100 0,100`;

    return (
        <div className="h-64 w-full">
            <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4"/>
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                    </linearGradient>
                    <clipPath id="forecastClip">
                        <polygon points={pointsWithBase} />
                    </clipPath>
                </defs>
                <rect x="0" y="0" width="100" height="100" fill="url(#forecastGradient)" clipPath="url(#forecastClip)" />
                <polyline
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                />
                {data.map((d, i) => {
                    const {x, y} = getCoords(d, i);
                    return <circle key={i} cx={x} cy={y} r="1.5" fill="#3b82f6" />;
                })}
            </svg>
            <div className="flex justify-between text-xs text-slate-400 mt-2 px-2">
                {data.map(d => <span key={d.time}>{d.time}</span>)}
            </div>
        </div>
    );
};


const Weather: React.FC = () => {
  const { windSpeed, waveHeight, rainChance, forecast } = DUMMY_WEATHER_DATA;

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Weather Intelligence Hub</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <InfoCard icon={<WindIcon className="w-6 h-6" />} label="Wind Speed" value={windSpeed} unit="km/h" />
        <InfoCard icon={<WavesIcon className="w-6 h-6" />} label="Wave Height" value={waveHeight} unit="m" />
        <InfoCard icon={<CloudRainIcon className="w-6 h-6" />} label="Rain Chance" value={rainChance} unit="%" />
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-white mb-4">Route Forecast Analysis (°C)</h2>
        <ForecastChart data={forecast} />
      </Card>
    </div>
  );
};

export default Weather;