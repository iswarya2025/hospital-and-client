import React from 'react';
import { BellIcon, LogOutIcon } from './icons';
import { DUMMY_USER } from '../constants';

interface NavbarProps {
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  return (
    <header className="bg-[#131823]/80 backdrop-blur-sm border-b border-slate-700/50 p-4 flex justify-end items-center space-x-6">
      <button className="text-slate-400 hover:text-blue-400 relative">
        <BellIcon className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
      </button>

      <div className="flex items-center space-x-3">
        <img
          src={`https://i.pravatar.cc/150?u=${DUMMY_USER.email}`}
          alt="User Avatar"
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p className="font-semibold text-slate-200">{DUMMY_USER.name}</p>
          <p className="text-sm text-slate-400">{DUMMY_USER.email}</p>
        </div>
      </div>

      <button
        onClick={onLogout}
        className="text-slate-400 hover:text-red-400"
        title="Logout"
      >
        <LogOutIcon className="w-6 h-6" />
      </button>
    </header>
  );
};

export default Navbar;