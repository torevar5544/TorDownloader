import React, { createContext, useContext, useState } from 'react';
import { Download, DownloadRequest } from '../types';

interface DownloadContextType {
  downloads: Download[];
  addDownload: (request: DownloadRequest) => Promise<string>;
  getDownloadById: (id: string) => Download | undefined;
}

const DownloadContext = createContext<DownloadContextType | undefined>(undefined);

export const useDownloads = () => {
  const context = useContext(DownloadContext);
  if (!context) {
    throw new Error('useDownloads must be used within a DownloadProvider');
  }
  return context;
};

export const DownloadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [downloads, setDownloads] = useState<Download[]>([]);

  const addDownload = async (request: DownloadRequest): Promise<string> => {
    const downloadId = Math.random().toString(36).substr(2, 9);
    
    // Determine platform from URL
    const platform = request.url.includes('youtube.com') || request.url.includes('youtu.be') 
      ? 'youtube' 
      : 'instagram';

    const newDownload: Download = {
      id: downloadId,
      userId: '1', // Would come from auth context
      url: request.url,
      title: `${platform} ${request.format.toUpperCase()} Download`,
      platform,
      format: request.format,
      quality: request.quality,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    setDownloads(prev => [newDownload, ...prev]);

    // Simulate download process
    setTimeout(() => {
      setDownloads(prev => prev.map(d => 
        d.id === downloadId 
          ? { ...d, status: 'processing' as const }
          : d
      ));
    }, 500);

    setTimeout(() => {
      setDownloads(prev => prev.map(d => 
        d.id === downloadId 
          ? { 
              ...d, 
              status: 'completed' as const,
              fileSize: Math.floor(Math.random() * 50000000) + 1000000 // Random file size
            }
          : d
      ));
    }, 3000);

    return downloadId;
  };

  const getDownloadById = (id: string): Download | undefined => {
    return downloads.find(d => d.id === id);
  };

  return (
    <DownloadContext.Provider value={{ downloads, addDownload, getDownloadById }}>
      {children}
    </DownloadContext.Provider>
  );
};