
import React, { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { apiClient } from '../services/apiClient';

const UserManagement: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const loadUsers = useCallback(async () => {
        setIsLoading(true);
        try {
            const userList = await apiClient.post<User[]>('/getUsers', {});
            setUsers(userList);
        } catch (error) {
            console.error("Failed to load users", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);
    
    const handleApprove = async (userId: string) => {
        try {
            const response = await apiClient.post<{ success: boolean; users: User[] }>('/approveUser', { userId });
            if(response.success) {
                setUsers(response.users);
            }
        } catch(error) {
            console.error(`Failed to approve user ${userId}`, error);
        }
    };

    if (isLoading) {
        return <p>Loading users...</p>;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">User Management</h2>
            <div className="bg-gray-800 rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Phone Number</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Role</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {users.map(user => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{user.phoneNumber}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        user.status === 'approved' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                                    }`}>
                                        {user.status}
                                    </span>
                                </td>
                                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{user.isAdmin ? 'Admin' : 'User'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    {user.status === 'pending' && (
                                        <button 
                                            onClick={() => handleApprove(user.id)}
                                            className="text-indigo-400 hover:text-indigo-300 bg-indigo-900/50 hover:bg-indigo-900/80 px-3 py-1 rounded-md"
                                        >
                                            Approve
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
