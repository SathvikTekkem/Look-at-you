import { Photo, Video, Person } from '../types';
import { apiClient } from './apiClient';

interface GalleryData {
  photos: Photo[];
  videos: Video[];
  people: Person[];
  highlights: Photo[];
}

/**
 * Fetches all gallery data from the secure backend API.
 * The backend serverless function is responsible for communicating with Google Drive,
 * running analysis with the Vision API, and returning the structured data.
 * 
 * @param forceRefresh - If true, this tells the backend to ignore its cache and re-fetch from Google Drive.
 */
export const fetchGalleryData = async (forceRefresh = false): Promise<GalleryData> => {
  try {
    /*
     * REAL IMPLEMENTATION:
     * This now calls our secure backend endpoint (a Google Cloud Function).
     * The backend function would handle:
     * 1. Authenticating the user's request (e.g., via a Firebase Auth token).
     * 2. Calling the Google Drive API with stored credentials to list files.
     * 3. (If refreshing) Sending new images to the Google Vision API for categorization/face detection.
     * 4. Querying its database (Firestore) for all the processed metadata.
     * 5. Returning the complete gallery data as a JSON response.
     */
    console.log(`Fetching from backend... forceRefresh: ${forceRefresh}`);
    
    // In a real app, you would pass an authentication token in the headers.
    // const token = await firebase.auth().currentUser.getIdToken();
    // const headers = { 'Authorization': `Bearer ${token}` };
    const response = await apiClient.post<GalleryData>('/getGalleryData', { forceRefresh });

    console.log('Successfully fetched data from backend.');
    return response;

  } catch (error) {
    console.error("Error fetching gallery data from backend:", error);
    // In a real app, you'd show an error message to the user.
    // For the demo, we'll fall back to generating mock data on error.
    return generateFallbackMockData();
  }
};


// This function is now only a fallback for demo purposes in case the API call fails.
const generateFallbackMockData = (): GalleryData => {
  console.warn("API call failed, falling back to mock data.");
  const TOTAL_PHOTOS = 50;
  const TOTAL_PEOPLE = 8;

  const people: Person[] = [];
  for (let i = 1; i <= TOTAL_PEOPLE; i++) {
    people.push({
      id: i,
      name: `Person ${i}`,
      faceThumbnailUrl: `https://i.pravatar.cc/150?u=${i}`,
      photoCount: 0,
    });
  }

  const photos: Photo[] = [];
  const tags = ['trip', 'portrait', 'event', 'nature'];
  const now = new Date().getTime();

  for (let i = 1; i <= TOTAL_PHOTOS; i++) {
    const date = new Date(Date.now() - Math.floor(Math.random() * 3 * 365 * 24 * 60 * 60 * 1000));
    const personCount = Math.floor(Math.random() * 3);
    const personIds: number[] = [];
    if (personCount > 0) {
      const shuffledPeople = [...people].sort(() => 0.5 - Math.random());
      for (let j = 0; j < personCount; j++) {
        personIds.push(shuffledPeople[j].id);
      }
    }
    photos.push({
      id: `photo_mock_${i}`,
      url: `https://picsum.photos/800/600?random=${i}&t=${now}`,
      date: date.toISOString(),
      location: `Location ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
      tags: [tags[Math.floor(Math.random() * tags.length)]],
      isFavorite: Math.random() > 0.8,
      personIds: personIds,
      isHighlight: Math.random() > 0.9,
    });
  }
  
  people.forEach(person => {
      person.photoCount = photos.filter(photo => photo.personIds.includes(person.id)).length;
  });

  const videos: Video[] = [];
  for (let i = 1; i <= 12; i++) {
    videos.push({
      id: `video_mock_${i}`,
      url: '#',
      thumbnailUrl: `https://picsum.photos/seed/${i + 200}/400/225`,
      title: `Awesome Video ${i}`,
      duration: `${Math.floor(Math.random() * 10) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    });
  }

  return {
    photos,
    videos,
    people: people.filter(p => p.photoCount > 0),
    highlights: photos.filter(p => p.isHighlight),
  };
};
