
import React, { useState } from 'react';
import { AdminView, Photo } from '../types';
import UserManagement from './UserManagement';
import HighlightManagement from './HighlightManagement';

interface AdminPanelProps {
    allPhotos: Photo[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ allPhotos }) => {
    const [adminView, setAdminView] = useState<AdminView>(AdminView.USERS);

    return (
        <div className="p-4 md:p-8 text-white">
            <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

            <div className="flex border-b border-gray-700 mb-6">
                <button 
                    onClick={() => setAdminView(AdminView.USERS)}
                    className={`px-4 py-2 font-medium text-sm ${adminView === AdminView.USERS ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-gray-400 hover:text-white'}`}
                >
                    {AdminView.USERS}
                </button>
                <button 
                    onClick={() => setAdminView(AdminView.HIGHLIGHTS)}
                    className={`px-4 py-2 font-medium text-sm ${adminView === AdminView.HIGHLIGHTS ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-gray-400 hover:text-white'}`}
                >
                    {AdminView.HIGHLIGHTS}
                </button>
            </div>

            <div>
                {adminView === AdminView.USERS && <UserManagement />}
                {adminView === AdminView.HIGHLIGHTS && <HighlightManagement allPhotos={allPhotos} />}
            </div>
        </div>
    );
};

export default AdminPanel;
