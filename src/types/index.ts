export interface User {
  id: string;
  email: string;
  username: string;
  role: 'user' | 'admin';
  createdAt: string;
  lastLogin: string;
}

export interface Download {
  id: string;
  userId: string;
  url: string;
  title: string;
  platform: 'youtube' | 'instagram';
  format: 'mp4' | 'mp3';
  quality: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  fileSize?: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface DownloadRequest {
  url: string;
  format: 'mp4' | 'mp3';
  quality: string;
}