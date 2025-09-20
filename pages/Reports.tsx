import React from 'react';
import Card from '../components/Card';
import { DUMMY_ANALYTICS_DATA } from '../constants';
import { ShipIcon, FuelIcon, BarChartIcon } from '../components/icons';

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number }> = ({ icon, label, value }) => (
    <Card className="flex items-center">
        <div className="p-3 bg-blue-900/50 rounded-lg mr-4">
            {icon}
        </div>
        <div>
            <p className="text-slate-400">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </Card>
);

const DonutChart: React.FC<{ data: { name: string; value: number }[] }> = ({ data }) => {
    const total = data.reduce((acc, item) => acc + item.value, 0);
    const colors = ['#3b82f6', '#22c55e', '#f59e0b'];
    let cumulative = 0;

    const slices = data.map((item, index) => {
        const percentage = (item.value / total) * 100;
        const startAngle = (cumulative / 100) * 360;
        cumulative += percentage;
        const endAngle = (cumulative / 100) * 360;
        
        const largeArcFlag = percentage > 50 ? 1 : 0;

        const x1 = 50 + 40 * Math.cos(Math.PI * startAngle / 180);
        const y1 = 50 + 40 * Math.sin(Math.PI * startAngle / 180);
        const x2 = 50 + 40 * Math.cos(Math.PI * endAngle / 180);
        const y2 = 50 + 40 * Math.sin(Math.PI * endAngle / 180);

        return (
            <path
                key={index}
                d={`M 50,50 L ${x1},${y1} A 40,40 0 ${largeArcFlag},1 ${x2},${y2} Z`}
                fill={colors[index % colors.length]}
            />
        );
    });

    return (
        <div className="flex flex-col md:flex-row items-center">
            <div className="relative w-48 h-48">
                <svg viewBox="0 0 100 100">
                    {slices}
                    <circle cx="50" cy="50" r="25" fill="#161b22" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold text-white">{DUMMY_ANALYTICS_DATA.tripsThisMonth}</span>
                    <span className="text-sm text-slate-400">Total Trips</span>
                </div>
            </div>
            <div className="md:ml-8 mt-4 md:mt-0">
                <ul className="space-y-2">
                {data.map((item, index) => (
                    <li key={index} className="flex items-center">
                    <span
                        className="w-4 h-4 rounded-full mr-3"
                        style={{ backgroundColor: colors[index % colors.length] }}
                    ></span>
                    <span className="text-slate-300">{item.name}: {item.value}%</span>
                    </li>
                ))}
                </ul>
            </div>
        </div>
    );
};

const Reports: React.FC = () => {
    const { tripsThisMonth, avgFuelSaved, routeModeUsage } = DUMMY_ANALYTICS_DATA;

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-6">Reports & Analytics</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <StatCard icon={<ShipIcon className="w-6 h-6 text-blue-400"/>} label="Trips This Month" value={tripsThisMonth} />
                <StatCard icon={<FuelIcon className="w-6 h-6 text-blue-400"/>} label="Avg. Fuel Saved" value={`${avgFuelSaved}%`} />
                <StatCard icon={<BarChartIcon className="w-6 h-6 text-blue-400"/>} label="Efficiency Gain" value="+5%" />
            </div>

            <Card>
                <h2 className="text-xl font-semibold text-white mb-4">Route Mode Usage</h2>
                <DonutChart data={routeModeUsage} />
            </Card>
        </div>
    );
};

export default Reports;