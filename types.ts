
export enum AuthStatus {
  UNAUTHENTICATED,
  PENDING,
  APPROVED,
}

export interface Photo {
  id: string;
  url: string;
  date: string; // ISO 8601 format
  location: string;
  tags: string[];
  isFavorite: boolean;
  personIds: number[];
  isHighlight?: boolean;
}

export interface Video {
  id: string;
  url: string;
  thumbnailUrl: string;
  title: string;
  duration: string;
}

export interface Person {
  id: number;
  name: string;
  faceThumbnailUrl: string;
  photoCount: number;
}

export interface User {
  id: string;
  phoneNumber: string;
  status: 'pending' | 'approved';
  isAdmin: boolean;
}

export enum View {
  PHOTOS = 'Photos',
  VIDEOS = 'Videos',
  PEOPLE = 'People',
  ADMIN = 'Admin',
}

export enum AdminView {
  USERS = 'User Management',
  HIGHLIGHTS = 'Highlight Photos',
}

export enum PhotoCategory {
  ALL = 'All Photos',
  ON_THIS_DAY = 'On This Day',
  TRIPS = 'Trips',
  PORTRAITS = 'Portraits',
  FAVORITES = 'Favorites',
  RECENTLY_ADDED = 'Recently Added',
}
