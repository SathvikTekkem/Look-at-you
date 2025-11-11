
import { Photo, User } from '../types';

// In a real application, this would be stored in an environment variable (.env file)
// For example: REACT_APP_API_BASE_URL=https://us-central1-your-project-id.cloudfunctions.net
const API_BASE_URL = 'https://api.example.com'; // This is a placeholder and will not work.

let galleryCache: any = null;
const simulatedUsers: User[] = [
    { id: 'user-1', phoneNumber: '+1-555-123-4567', status: 'approved', isAdmin: true },
    { id: 'user-2', phoneNumber: '+1-555-888-4321', status: 'pending', isAdmin: false },
    { id: 'user-3', phoneNumber: '+1-555-777-9876', status: 'approved', isAdmin: false },
    { id: 'user-4', phoneNumber: '+1-555-222-3333', status: 'pending', isAdmin: false },
];

// This simulates a very simple backend response for the demo.
// In a real scenario, this logic would live in your Google Cloud Function.
const SIMULATED_BACKEND = {
  getGalleryData: (forceRefresh = false) => {
    if (galleryCache && !forceRefresh) {
        console.log("Simulated backend returned cached gallery data.");
        return galleryCache;
    }
    console.log(`Simulated backend generating new gallery data. forceRefresh: ${forceRefresh}`);
    const now = new Date().getTime();
    const people = Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      name: `Person ${i + 1}`,
      faceThumbnailUrl: `https://i.pravatar.cc/150?u=${i + 1}&t=${now}`,
      photoCount: 0,
    }));

    const photos = Array.from({ length: 100 }, (_, i) => {
        const personCount = Math.floor(Math.random() * 4);
        const personIds = [...people].sort(() => 0.5 - Math.random()).slice(0, personCount).map(p => p.id);
        return {
            id: `photo_${i}`, // Use a stable ID for highlight selection
            url: `https://picsum.photos/800/600?random=${i}&t=${now}`,
            date: new Date(Date.now() - Math.floor(Math.random() * 3 * 365 * 24 * 60 * 60 * 1000)).toISOString(),
            location: `Location ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
            tags: [['trip', 'portrait', 'event', 'nature'][Math.floor(Math.random() * 4)]],
            isFavorite: Math.random() > 0.8,
            personIds: personIds,
            isHighlight: Math.random() > 0.9,
        };
    });

    people.forEach(p => {
        p.photoCount = photos.filter(photo => photo.personIds.includes(p.id)).length;
    });
    
    const videos = Array.from({ length: 20 }, (_, i) => ({
        id: `video_${i}_${now}`,
        url: '#',
        thumbnailUrl: `https://picsum.photos/seed/${i + 200 + now}/400/225`,
        title: `Awesome Video ${i}`,
        duration: `${Math.floor(Math.random() * 10) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    }));

    galleryCache = {
        photos,
        videos,
        people: people.filter(p => p.photoCount > 0),
        highlights: photos.filter(p => p.isHighlight).sort(() => 0.5 - Math.random()),
    };
    return galleryCache;
  },
  getUsers: () => {
      console.log("Simulated backend returning users.");
      return simulatedUsers;
  },
  approveUser: (userId: string) => {
      console.log(`Simulated backend approving user: ${userId}`);
      const user = simulatedUsers.find(u => u.id === userId);
      if (user) {
          user.status = 'approved';
      }
      return { success: true, users: simulatedUsers };
  },
  setHighlights: (photoIds: string[]) => {
      console.log("Simulated backend setting new highlights:", photoIds);
      if(galleryCache) {
          galleryCache.photos.forEach((p: Photo) => {
              p.isHighlight = photoIds.includes(p.id);
          });
          galleryCache.highlights = galleryCache.photos.filter((p: Photo) => p.isHighlight);
      }
      return { success: true };
  }
};


/**
 * A simple wrapper for fetch to centralize API calls.
 */
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async post<T>(endpoint: string, body: unknown, options: RequestInit = {}): Promise<T> {
    // In a real app, this would make a network request:
    // const response = await fetch(`${this.baseUrl}${endpoint}`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     ...options.headers,
    //   },
    //   body: JSON.stringify(body),
    //   ...options,
    // });
    // if (!response.ok) {
    //   throw new Error(`API error: ${response.statusText}`);
    // }
    // return response.json();
    
    // For demonstration, we simulate the API call and response.
    console.log(`[API Client] POST to ${endpoint} with body:`, body);
    return new Promise((resolve) => {
        setTimeout(() => {
            if (endpoint === '/getGalleryData') {
                const data = SIMULATED_BACKEND.getGalleryData((body as { forceRefresh?: boolean }).forceRefresh);
                resolve(data as T);
            } else if (endpoint === '/getUsers') {
                resolve(SIMULATED_BACKEND.getUsers() as T);
            } else if (endpoint === '/approveUser') {
                const { userId } = body as { userId: string };
                resolve(SIMULATED_BACKEND.approveUser(userId) as T);
            } else if (endpoint === '/setHighlights') {
                const { photoIds } = body as { photoIds: string[] };
                resolve(SIMULATED_BACKEND.setHighlights(photoIds) as T);
            }
        }, 500); // Simulate network delay
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
