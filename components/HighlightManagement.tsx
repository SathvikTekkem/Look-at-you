
import React, { useState, useEffect } from 'react';
import { Photo } from '../types';
import { apiClient } from '../services/apiClient';

interface HighlightManagementProps {
    allPhotos: Photo[];
}

const HighlightManagement: React.FC<HighlightManagementProps> = ({ allPhotos }) => {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const initialHighlights = new Set(allPhotos.filter(p => p.isHighlight).map(p => p.id));
        setSelectedIds(initialHighlights);
    }, [allPhotos]);

    const handleToggleSelect = (photoId: string) => {
        setSelectedIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(photoId)) {
                newSet.delete(photoId);
            } else {
                newSet.add(photoId);
            }
            return newSet;
        });
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await apiClient.post('/setHighlights', { photoIds: Array.from(selectedIds) });
            // In a real app, you might want to show a success toast message.
            alert("Highlights saved! Refresh the app to see changes on the main slideshow (via the Sync button).");
        } catch(error) {
            console.error("Failed to save highlights", error);
        } finally {
            setIsSaving(false);
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-2xl font-bold">Manage Slideshow Highlights</h2>
                    <p className="text-gray-400">{selectedIds.size} photos selected</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="px-6 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-indigo-800 disabled:cursor-wait focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900"
                >
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
                {allPhotos.map(photo => {
                    const isSelected = selectedIds.has(photo.id);
                    return (
                        <div 
                            key={photo.id}
                            onClick={() => handleToggleSelect(photo.id)}
                            className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group"
                        >
                            <img 
                                src={photo.url} 
                                alt={`photo ${photo.id}`} 
                                className={`w-full h-full object-cover transition-all duration-300 ${isSelected ? 'scale-90 opacity-100' : 'opacity-60 group-hover:opacity-100'}`}
                            />
                            <div className={`absolute inset-0 border-4 rounded-lg transition-all duration-300 ${isSelected ? 'border-indigo-500' : 'border-transparent group-hover:border-gray-500'}`}></div>
                             {isSelected && (
                                <div className="absolute top-2 right-2 bg-indigo-600 rounded-full p-1">
                                     <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default HighlightManagement;
