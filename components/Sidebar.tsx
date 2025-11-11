
import React from 'react';
import { View } from '../types';
import { PhotoIcon } from './icons/PhotoIcon';
import { VideoIcon } from './icons/VideoIcon';
import { PeopleIcon } from './icons/PeopleIcon';
import { LogoutIcon } from './icons/LogoutIcon';
import { SyncIcon } from './icons/SyncIcon';
import { AdminIcon } from './icons/AdminIcon';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  onLogout: () => void;
  onSync: () => void;
  isSyncing: boolean;
  lastSynced: Date | null;
  isAdmin: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onLogout, onSync, isSyncing, lastSynced, isAdmin }) => {
  const navItems = [
    { view: View.PHOTOS, icon: PhotoIcon, label: 'Photos' },
    { view: View.VIDEOS, icon: VideoIcon, label: 'Videos' },
    { view: View.PEOPLE, icon: PeopleIcon, label: 'People' },
  ];
  
  if (isAdmin) {
      navItems.push({ view: View.ADMIN, icon: AdminIcon, label: 'Admin Panel' });
  }

  const formatTime = (date: Date | null) => {
      if (!date) return 'Never';
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  return (
    <aside className="w-20 md:w-64 bg-gray-800 p-2 md:p-4 flex flex-col justify-between border-r border-gray-700">
      <div>
        <div className="flex items-center justify-center md:justify-start mb-10 p-2">
          <PhotoIcon className="w-8 h-8 text-indigo-400" />
          <h1 className="hidden md:block ml-3 text-2xl font-bold text-white">Gallery</h1>
        </div>
        <nav>
          <ul>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <li key={item.view}>
                  <button
                    onClick={() => setCurrentView(item.view)}
                    className={`w-full flex items-center p-3 my-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="hidden md:block ml-4 font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div>
         <div className="px-3 py-2 mb-2">
            <button
                onClick={onSync}
                disabled={isSyncing}
                className="w-full flex items-center justify-center md:justify-start text-sm text-gray-300 hover:text-white disabled:opacity-50 disabled:cursor-wait"
            >
                <SyncIcon className={`w-5 h-5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span className="hidden md:block ml-2">{isSyncing ? 'Syncing...' : 'Sync with Drive'}</span>
            </button>
            <p className="hidden md:block text-xs text-center md:text-left text-gray-500 mt-1">
                Last synced: {formatTime(lastSynced)}
            </p>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center p-3 my-2 rounded-lg transition-colors text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <LogoutIcon className="w-6 h-6" />
          <span className="hidden md:block ml-4 font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
