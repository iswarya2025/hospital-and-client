import React from 'react';
import { Page } from '../App';
import {
  ShipIcon,
  LayoutDashboardIcon,
  MapIcon,
  RouteIcon,
  WindIcon,
  FuelIcon,
  BarChartIcon,
  SettingsIcon,
} from './icons';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: Page;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li>
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={`flex items-center p-3 rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-blue-600 text-white'
          : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
      }`}
    >
      {icon}
      <span className="ml-4 text-lg">{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const navItems: { label: Page; icon: React.ReactNode }[] = [
    { label: 'Dashboard', icon: <LayoutDashboardIcon className="w-6 h-6" /> },
    { label: 'Route Planning', icon: <RouteIcon className="w-6 h-6" /> },
    { label: 'Live Map', icon: <MapIcon className="w-6 h-6" /> },
    { label: 'Weather', icon: <WindIcon className="w-6 h-6" /> },
    { label: 'Fuel', icon: <FuelIcon className="w-6 h-6" /> },
    { label: 'Ships', icon: <ShipIcon className="w-6 h-6" /> },
    { label: 'Reports', icon: <BarChartIcon className="w-6 h-6" /> },
    { label: 'Settings', icon: <SettingsIcon className="w-6 h-6" /> },
  ];

  return (
    <aside className="w-72 bg-[#131823] text-white flex flex-col p-4">
      <div className="flex items-center mb-10 p-3">
        <ShipIcon className="w-10 h-10 text-blue-400" />
        <h1 className="text-2xl font-bold ml-3">ShipRoute</h1>
      </div>
      <nav>
        <ul className="space-y-3">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              isActive={currentPage === item.label}
              onClick={() => setCurrentPage(item.label)}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;