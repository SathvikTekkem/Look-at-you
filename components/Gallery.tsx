
import React, { useState, useEffect, useCallback } from 'react';
import { View, PhotoCategory, Person, Photo, Video } from '../types';
import Sidebar from './Sidebar';
import PhotosView from './PhotosView';
import VideosView from './VideosView';
import PeopleView from './PeopleView';
import AdminPanel from './AdminPanel';
import { fetchGalleryData } from '../services/galleryService';
import LoadingSpinner from './LoadingSpinner';

interface GalleryProps {
  onLogout: () => void;
  isAdmin: boolean;
}

export interface GalleryData {
    photos: Photo[];
    videos: Video[];
    people: Person[];
    highlights: Photo[];
}


const Gallery: React.FC<GalleryProps> = ({ onLogout, isAdmin }) => {
  const [currentView, setCurrentView] = useState<View>(View.PHOTOS);
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>(PhotoCategory.ALL);
  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null);

  const [galleryData, setGalleryData] = useState<GalleryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  
  const loadData = useCallback(async (forceRefresh = false) => {
      if (forceRefresh) {
        setIsSyncing(true);
      } else {
        setIsLoading(true);
      }

      try {
          const data = await fetchGalleryData(forceRefresh);
          setGalleryData(data);
          setLastSynced(new Date());
      } catch (error) {
          console.error("Failed to fetch gallery data", error);
          // TODO: Add error state to UI
      } finally {
          setIsLoading(false);
          setIsSyncing(false);
      }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);
  
  
  const handleSelectPerson = (personId: number) => {
    setSelectedPersonId(personId);
    setCurrentView(View.PHOTOS);
    setActiveCategory(PhotoCategory.ALL);
  };
  
  const handleViewChange = (view: View) => {
    setCurrentView(view);
    setSelectedPersonId(null);
    setActiveCategory(PhotoCategory.ALL);
  }

  const renderView = () => {
    if (!galleryData) return null;

    switch (currentView) {
      case View.PHOTOS:
        return <PhotosView 
                    activeCategory={activeCategory} 
                    setActiveCategory={setActiveCategory} 
                    selectedPersonId={selectedPersonId}
                    allPhotos={galleryData.photos}
                    highlights={galleryData.highlights}
                    people={galleryData.people}
                />;
      case View.VIDEOS:
        return <VideosView videos={galleryData.videos} />;
      case View.PEOPLE:
        return <PeopleView people={galleryData.people} onSelectPerson={handleSelectPerson} />;
      case View.ADMIN:
        return isAdmin ? <AdminPanel allPhotos={galleryData.photos} /> : null;
      default:
        return <PhotosView 
                    activeCategory={activeCategory} 
                    setActiveCategory={setActiveCategory} 
                    selectedPersonId={selectedPersonId}
                    allPhotos={galleryData.photos}
                    highlights={galleryData.highlights}
                    people={galleryData.people}
                />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={handleViewChange} 
        onLogout={onLogout}
        onSync={() => loadData(true)}
        isSyncing={isSyncing}
        lastSynced={lastSynced}
        isAdmin={isAdmin}
      />
      <main className="flex-1 overflow-y-auto">
        {isLoading ? (
           <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
           </div>
        ) : (
          renderView()
        )}
      </main>
    </div>
  );
};

export default Gallery;
