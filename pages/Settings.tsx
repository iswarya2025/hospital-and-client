import React, { useState } from 'react';
import Card from '../components/Card';
import { DUMMY_USER, DUMMY_SHIPS } from '../constants';
import { User } from '../types';

const InputField: React.FC<{ label: string; value: string; type?: string; disabled?: boolean }> = ({ label, value, type = 'text', disabled = false }) => (
    <div>
        <label className="block text-sm font-medium text-slate-400">{label}</label>
        <input
            type={type}
            defaultValue={value}
            disabled={disabled}
            className="mt-1 block w-full px-3 py-2 border border-slate-600 bg-slate-800 text-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:opacity-70 disabled:cursor-not-allowed"
        />
    </div>
);

const SelectField: React.FC<{ label: string; value: string; options: string[]; }> = ({ label, value, options }) => (
     <div>
        <label className="block text-sm font-medium text-slate-400">{label}</label>
        <select
            defaultValue={value}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-600 bg-slate-800 text-slate-200 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
        >
            {options.map(opt => <option key={opt}>{opt}</option>)}
        </select>
    </div>
);

const Settings: React.FC = () => {
  const [user, setUser] = useState<User>(DUMMY_USER);

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Settings</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
            <Card>
                <div className="flex flex-col items-center">
                    <img
                        src={`https://i.pravatar.cc/150?u=${user.email}`}
                        alt="User Avatar"
                        className="w-32 h-32 rounded-full mb-4 border-4 border-slate-700"
                    />
                    <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                    <p className="text-slate-400">{user.email}</p>
                </div>
            </Card>
        </div>
        <div className="lg:col-span-2">
            <form onSubmit={e => e.preventDefault()}>
                <Card>
                    <h3 className="text-xl font-semibold mb-6 text-white">User Profile</h3>
                    <div className="space-y-4">
                        <InputField label="Full Name" value={user.name} />
                        <InputField label="Email Address" value={user.email} type="email" disabled />
                    </div>
                </Card>
                <Card className="mt-6">
                    <h3 className="text-xl font-semibold mb-6 text-white">Preferences</h3>
                    <div className="space-y-4">
                        <SelectField label="Default Ship" value={user.defaultShip} options={DUMMY_SHIPS.map(s => s.name)} />
                        <SelectField label="Preferred Route Mode" value={user.preferredMode} options={['Shortest', 'Fuel-efficient', 'Safe']} />
                        <SelectField label="Notifications" value={user.notifications} options={['Email', 'Push', 'None']} />
                    </div>
                </Card>
                <div className="mt-6 flex justify-end">
                    <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;