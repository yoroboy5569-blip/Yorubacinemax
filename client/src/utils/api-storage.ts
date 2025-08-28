import { Movie, Comment, WebsiteSettings } from '@/types/movie';
import { v4 as uuidv4 } from 'uuid';

// API client utility functions to replace Supabase calls

// Movie functions
export const getMovies = async (): Promise<Movie[]> => {
  const response = await fetch('/api/movies');
  if (!response.ok) {
    console.error('Error fetching movies:', response.statusText);
    return [];
  }
  const data = await response.json();
  
  return data.map((movie: any) => ({
    id: movie.id,
    title: movie.title,
    poster: movie.poster,
    downloadLink: movie.downloadLink,
    genre: movie.genre,
    releaseDate: movie.releaseDate,
    stars: movie.stars,
    runtime: movie.runtime,
    rating: parseFloat(movie.rating),
    category: movie.category,
    description: movie.description,
    popularity: movie.popularity,
    createdAt: movie.createdAt
  }));
};

export const saveMovie = async (movie: Movie): Promise<void> => {
  // For new movies, don't send ID - let database generate it
  // For existing movies, include the ID for updates
  const isNewMovie = !movie.id || movie.id === 'temp';
  
  const movieData: any = {
    title: movie.title,
    poster: movie.poster,
    downloadLink: movie.downloadLink,
    genre: movie.genre,
    releaseDate: movie.releaseDate,
    stars: movie.stars,
    runtime: movie.runtime,
    rating: movie.rating.toString(),
    category: movie.category,
    description: movie.description,
    popularity: movie.popularity
  };
  
  // Only include ID for updates (not for new movies)
  if (!isNewMovie) {
    movieData.id = movie.id;
  }

  const method = isNewMovie ? 'POST' : 'PUT';
  const url = isNewMovie ? '/api/movies' : `/api/movies/${movie.id}`;

  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(movieData),
  });

  if (!response.ok) {
    console.error('Error saving movie:', response.statusText);
    throw new Error('Failed to save movie');
  }
};

export const deleteMovie = async (movieId: string): Promise<void> => {
  const response = await fetch(`/api/movies/${movieId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    console.error('Error deleting movie:', response.statusText);
    throw new Error('Failed to delete movie');
  }
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
  if (!query.trim()) return getMovies();

  const response = await fetch(`/api/movies/search?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    console.error('Error searching movies:', response.statusText);
    return [];
  }

  const data = await response.json();
  
  return data.map((movie: any) => ({
    id: movie.id,
    title: movie.title,
    poster: movie.poster,
    downloadLink: movie.downloadLink,
    genre: movie.genre,
    releaseDate: movie.releaseDate,
    stars: movie.stars,
    runtime: movie.runtime,
    rating: parseFloat(movie.rating),
    category: movie.category,
    description: movie.description,
    popularity: movie.popularity,
    createdAt: movie.createdAt
  }));
};

// Comment functions
export const getComments = async (): Promise<Comment[]> => {
  const response = await fetch('/api/comments');
  if (!response.ok) {
    console.error('Error fetching comments:', response.statusText);
    return [];
  }

  const data = await response.json();
  
  return data.map((comment: any) => ({
    id: comment.id,
    movieId: comment.movieId,
    name: comment.name,
    comment: comment.comment,
    timestamp: comment.createdAt
  }));
};

export const getCommentsForMovie = async (movieId: string): Promise<Comment[]> => {
  const response = await fetch(`/api/comments?movieId=${encodeURIComponent(movieId)}`);
  if (!response.ok) {
    console.error('Error fetching comments for movie:', response.statusText);
    return [];
  }

  const data = await response.json();
  
  return data.map((comment: any) => ({
    id: comment.id,
    movieId: comment.movieId,
    name: comment.name,
    comment: comment.comment,
    timestamp: comment.createdAt
  }));
};

export const saveComment = async (comment: Comment): Promise<void> => {
  const commentData = {
    movieId: comment.movieId,
    name: comment.name,
    comment: comment.comment
  };

  const response = await fetch('/api/comments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commentData),
  });

  if (!response.ok) {
    console.error('Error saving comment:', response.statusText);
    throw new Error('Failed to save comment');
  }
};

export const deleteComment = async (commentId: string): Promise<void> => {
  const response = await fetch(`/api/comments/${commentId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    console.error('Error deleting comment:', response.statusText);
    throw new Error('Failed to delete comment');
  }
};

// Settings functions
export const getSettings = async (): Promise<WebsiteSettings> => {
  const response = await fetch('/api/settings');
  if (!response.ok) {
    console.error('Error fetching settings:', response.statusText);
    // Return default settings if API fails
    return {
      name: 'Yoruba Cinemax',
      tagline: 'Nigeria\'s Premier Yoruba Movie Destination',
      adminPassword: 'Ademola5569',
      contactEmail: 'contact@yorubacinemax.com',
      advertiseEmail: 'advertise@yorubacinemax.com',
      copyrightYear: 2025,
      facebookUrl: '',
      twitterUrl: '',
      instagramUrl: '',
      youtubeUrl: ''
    };
  }

  const data = await response.json();
  
  return {
    name: data.name,
    tagline: data.tagline,
    adminPassword: data.adminPassword,
    contactEmail: data.contactEmail,
    advertiseEmail: data.advertiseEmail,
    copyrightYear: data.copyrightYear,
    facebookUrl: data.facebookUrl || '',
    twitterUrl: data.twitterUrl || '',
    instagramUrl: data.instagramUrl || '',
    youtubeUrl: data.youtubeUrl || ''
  };
};

export const saveSettings = async (settings: WebsiteSettings): Promise<void> => {
  const settingsData = {
    name: settings.name,
    tagline: settings.tagline,
    adminPassword: settings.adminPassword,
    contactEmail: settings.contactEmail,
    advertiseEmail: settings.advertiseEmail,
    copyrightYear: settings.copyrightYear,
    facebookUrl: settings.facebookUrl,
    twitterUrl: settings.twitterUrl,
    instagramUrl: settings.instagramUrl,
    youtubeUrl: settings.youtubeUrl
  };

  const response = await fetch('/api/settings', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(settingsData),
  });

  if (!response.ok) {
    console.error('Error saving settings:', response.statusText);
    throw new Error('Failed to save settings');
  }
};

// Admin authentication (keep as localStorage-based for simplicity)
const ADMIN_AUTH_KEY = 'yoruba-cinemax-admin-auth';

export const isAdminAuthenticated = (): boolean => {
  const auth = localStorage.getItem(ADMIN_AUTH_KEY);
  if (!auth) return false;
  
  const authData = JSON.parse(auth);
  const now = new Date().getTime();
  
  // Session expires after 24 hours
  return authData.timestamp > now - (24 * 60 * 60 * 1000);
};

export const setAdminAuthenticated = (): void => {
  const authData = {
    authenticated: true,
    timestamp: new Date().getTime()
  };
  localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(authData));
};

export const clearAdminAuthentication = (): void => {
  localStorage.removeItem(ADMIN_AUTH_KEY);
};

// Utility functions
export const generateId = (): string => {
  return uuidv4();
};