import React, { useMemo, useState } from 'react';
import { PhotoCategory, Photo, Person } from '../types';
import Slideshow from './Slideshow';
import ImageGrid from './ImageGrid';

interface CategoryFiltersProps {
    activeCategory: PhotoCategory;
    setActiveCategory: (category: PhotoCategory) => void;
}

const CategoryFilters: React.FC<CategoryFiltersProps> = ({ activeCategory, setActiveCategory }) => {
  const categories = Object.values(PhotoCategory);

  return (
    <div className="px-4 md:px-8 pt-6 pb-4 flex items-center overflow-x-auto">
        <div className="flex space-x-2">
            {categories.map((category) => (
                <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors ${
                    activeCategory === category
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                >
                {category}
                </button>
            ))}
        </div>
    </div>
  );
};


interface PhotosViewProps {
    activeCategory: PhotoCategory;
    setActiveCategory: (category: PhotoCategory) => void;
    selectedPersonId: number | null;
    allPhotos: Photo[];
    highlights: Photo[];
    people: Person[];
}

const PhotosView: React.FC<PhotosViewProps> = ({ activeCategory, setActiveCategory, selectedPersonId, allPhotos, highlights, people }) => {
  
  const filteredPhotos = useMemo(() => {
    let photos = allPhotos;

    if (selectedPersonId !== null) {
      return photos.filter(p => p.personIds.includes(selectedPersonId));
    }

    switch (activeCategory) {
      case PhotoCategory.FAVORITES:
        return photos.filter(p => p.isFavorite);
      case PhotoCategory.PORTRAITS:
        return photos.filter(p => p.tags.includes('portrait'));
      case PhotoCategory.TRIPS:
        return photos.filter(p => p.tags.includes('trip'));
      case PhotoCategory.RECENTLY_ADDED:
        return [...photos].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      case PhotoCategory.ON_THIS_DAY:
        const today = new Date();
        const todayMonth = today.getMonth();
        const todayDate = today.getDate();
        return photos.filter(p => {
          const photoDate = new Date(p.date);
          return photoDate.getMonth() === todayMonth && photoDate.getDate() === todayDate;
        });
      case PhotoCategory.ALL:
      default:
        return photos;
    }
  }, [activeCategory, selectedPersonId, allPhotos]);

  const selectedPerson = selectedPersonId !== null ? people.find(p => p.id === selectedPersonId) : null;

  return (
    <div className="h-full">
      <Slideshow photos={highlights} />
      <CategoryFilters activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      
      <div className="px-4 md:px-8 pb-8">
        {selectedPerson ? (
          <h2 className="text-2xl font-bold text-white mb-4">Photos of {selectedPerson.name}</h2>
        ) : (
          <h2 className="text-2xl font-bold text-white mb-4">{activeCategory}</h2>
        )}
        <ImageGrid photos={filteredPhotos} />
      </div>
    </div>
  );
};

export default PhotosView;
