import React from 'react';
import Card from '../components/Card';
import { DUMMY_SHIPS, DUMMY_ROUTE_PLANS } from '../constants';
import { ShipIcon, CheckCircleIcon, FuelIcon, RouteIcon } from '../components/icons';

const Dashboard: React.FC = () => {
  const activeShip = DUMMY_SHIPS.find(ship => ship.status === 'Active');
  const lastRoute = DUMMY_ROUTE_PLANS[2]; // 'Safe' route

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Ship Status Card */}
        <Card className="flex flex-col justify-between">
            <div>
                <div className="flex items-center text-slate-400">
                    <ShipIcon className="w-5 h-5 mr-2" />
                    <h2 className="text-lg font-semibold">Active Ship Status</h2>
                </div>
                {activeShip ? (
                <>
                    <p className="text-2xl font-bold mt-4 text-white">{activeShip.name} ({activeShip.id})</p>
                    <p className="text-green-400 font-semibold">{activeShip.status}</p>
                </>
                ) : (
                    <p className="text-xl mt-4">No active ship.</p>
                )}
            </div>
            {activeShip && (
                 <div className="mt-4">
                    <div className="flex items-center text-lg">
                        <FuelIcon className="w-5 h-5 mr-2 text-blue-400"/>
                        <span className="font-bold text-white">{activeShip.fuel}%</span>
                        <span className="text-slate-400 ml-1">fuel remaining</span>
                    </div>
                 </div>
            )}
        </Card>

        {/* System Status Card */}
        <Card>
            <div className="flex items-center text-slate-400">
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                <h2 className="text-lg font-semibold">System Status</h2>
            </div>
            <div className="mt-4 flex items-center">
                <CheckCircleIcon className="w-10 h-10 text-green-500 mr-4"/>
                <div>
                    <p className="text-xl font-bold text-white">All Systems Go</p>
                    <p className="text-slate-400">Weather conditions are favorable.</p>
                </div>
            </div>
        </Card>

        {/* Last Route Card */}
        <Card>
           <div className="flex items-center text-slate-400">
                <RouteIcon className="w-5 h-5 mr-2" />
                <h2 className="text-lg font-semibold">Last Route</h2>
            </div>
            <p className="text-xl font-bold mt-4 text-white">Chennai → Colombo</p>
            <div className="mt-2 space-y-1 text-slate-300">
                <p>Mode: <span className="font-semibold text-green-400">{lastRoute.mode}</span></p>
                <p>Distance: <span className="font-semibold">{lastRoute.distance} km</span></p>
                <p>ETA: <span className="font-semibold">{lastRoute.time} hrs</span></p>
            </div>
        </Card>

         {/* Fleet Overview */}
        <Card className="lg:row-span-2">
             <h2 className="text-lg font-semibold text-slate-400 mb-4">Fleet Overview</h2>
             <div className="space-y-4">
                 {DUMMY_SHIPS.map(ship => (
                     <div key={ship.id} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg">
                         <div>
                            <p className="font-bold text-white">{ship.name}</p>
                            <p className="text-sm text-slate-400">{ship.id}</p>
                         </div>
                         <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                             ship.status === 'Active' ? 'bg-green-900 text-green-300' : 
                             ship.status === 'In-Port' ? 'bg-blue-900 text-blue-300' : 
                             'bg-slate-700 text-slate-300'}`
                         }>
                             {ship.status}
                         </span>
                     </div>
                 ))}
             </div>
        </Card>

      </div>
    </div>
  );
};

export default Dashboard;