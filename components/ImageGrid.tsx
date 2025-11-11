import React from 'react';
import { Photo } from '../types';
import { HeartIcon } from './icons/HeartIcon';

interface ImageGridProps {
  photos: Photo[];
}

const ImageGrid: React.FC<ImageGridProps> = ({ photos }) => {
  if (photos.length === 0) {
    return <div className="text-center text-gray-400 py-10">No photos found for this category.</div>;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {photos.map((photo) => (
        <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
          <img
            src={photo.url.replace(/\/\d+\/\d+/, '/400/400')}
            alt={`Photo ${photo.id}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute bottom-0 left-0 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {photo.isFavorite && <HeartIcon className="w-5 h-5 text-red-500 fill-current" />}
            <p className="text-xs font-mono">{new Date(photo.date).toLocaleDateString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
