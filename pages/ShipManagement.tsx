import React from 'react';
import Card from '../components/Card';
import { DUMMY_SHIPS } from '../constants';
import { Ship } from '../types';
import { EyeIcon, EditIcon, TrashIcon } from '../components/icons';

const StatusBadge: React.FC<{ status: Ship['status'] }> = ({ status }) => (
  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
    status === 'Active' ? 'bg-green-900 text-green-300' : 
    status === 'In-Port' ? 'bg-blue-900 text-blue-300' : 
    'bg-slate-700 text-slate-300'}`
  }>
    {status}
  </span>
);

const ShipManagement: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Ship Management</h1>
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-left">
          <thead className="border-b border-slate-700">
            <tr>
              <th className="p-4 text-slate-400 font-semibold">Ship ID</th>
              <th className="p-4 text-slate-400 font-semibold">Name</th>
              <th className="p-4 text-slate-400 font-semibold">Status</th>
              <th className="p-4 text-slate-400 font-semibold">Fuel</th>
              <th className="p-4 text-slate-400 font-semibold">Location</th>
              <th className="p-4 text-slate-400 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_SHIPS.map((ship) => (
              <tr key={ship.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-800/50">
                <td className="p-4 font-mono text-sm text-slate-400">{ship.id}</td>
                <td className="p-4 font-semibold text-white">{ship.name}</td>
                <td className="p-4"><StatusBadge status={ship.status} /></td>
                <td className="p-4">
                  <div className="w-full bg-slate-700 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${ship.fuel}%` }}></div>
                  </div>
                  <span className="text-sm text-slate-400 ml-1">{ship.fuel}%</span>
                </td>
                <td className="p-4 text-slate-300">{ship.location}</td>
                <td className="p-4">
                  <div className="flex justify-center space-x-2">
                    <button className="p-2 text-slate-400 hover:text-blue-400 rounded-full hover:bg-slate-700" title="View"><EyeIcon className="w-5 h-5"/></button>
                    <button className="p-2 text-slate-400 hover:text-green-400 rounded-full hover:bg-slate-700" title="Edit"><EditIcon className="w-5 h-5"/></button>
                    <button className="p-2 text-slate-400 hover:text-red-400 rounded-full hover:bg-slate-700" title="Delete"><TrashIcon className="w-5 h-5"/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default ShipManagement;