import React from 'react';
import { Video } from '../types';
import { PlayIcon } from './icons/PlayIcon';

const VideoCard: React.FC<{ video: Video }> = ({ video }) => {
  return (
    <div className="group relative aspect-video overflow-hidden rounded-lg shadow-lg bg-gray-800">
      <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <PlayIcon className="w-8 h-8 text-white" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 p-3 text-white">
        <h3 className="font-semibold">{video.title}</h3>
        <p className="text-xs text-gray-300">{video.duration}</p>
      </div>
    </div>
  );
};

interface VideosViewProps {
    videos: Video[];
}

const VideosView: React.FC<VideosViewProps> = ({ videos }) => {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Videos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default VideosView;
