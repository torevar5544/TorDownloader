import React, { useState } from 'react';
import { useDownloads } from '../contexts/DownloadContext';
import { Download, Youtube, Instagram, Loader2 } from 'lucide-react';

export const DownloadForm: React.FC = () => {
  const [url, setUrl] = useState('');
  const [format, setFormat] = useState<'mp4' | 'mp3'>('mp4');
  const [quality, setQuality] = useState('720p');
  const [isLoading, setIsLoading] = useState(false);
  const { addDownload } = useDownloads();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    try {
      await addDownload({ url: url.trim(), format, quality });
      setUrl('');
    } catch (error) {
      console.error('Download error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getPlatformIcon = () => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      return <Youtube className="w-5 h-5 text-red-500" />;
    }
    if (url.includes('instagram.com')) {
      return <Instagram className="w-5 h-5 text-pink-500" />;
    }
    return <Download className="w-5 h-5 text-gray-400" />;
  };

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-2xl border border-orange-500/20 p-8 shadow-2xl">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-orange-500/20 rounded-lg">
          <Download className="w-6 h-6 text-orange-500" />
        </div>
        <h2 className="text-2xl font-bold text-white">Download Media</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* URL Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Media URL
          </label>
          <div className="relative">
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              placeholder="Paste YouTube or Instagram URL here..."
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              {getPlatformIcon()}
            </div>
          </div>
        </div>

        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Format
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormat('mp4')}
              className={`p-4 rounded-lg border-2 transition-all ${
                format === 'mp4'
                  ? 'border-orange-500 bg-orange-500/20 text-orange-400'
                  : 'border-gray-600 bg-gray-800/30 text-gray-400 hover:border-gray-500 hover:text-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="text-lg font-semibold">MP4</div>
                <div className="text-xs opacity-75">Video</div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setFormat('mp3')}
              className={`p-4 rounded-lg border-2 transition-all ${
                format === 'mp3'
                  ? 'border-orange-500 bg-orange-500/20 text-orange-400'
                  : 'border-gray-600 bg-gray-800/30 text-gray-400 hover:border-gray-500 hover:text-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="text-lg font-semibold">MP3</div>
                <div className="text-xs opacity-75">Audio</div>
              </div>
            </button>
          </div>
        </div>

        {/* Quality Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Quality
          </label>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
          >
            {format === 'mp4' ? (
              <>
                <option value="1080p">1080p (Full HD)</option>
                <option value="720p">720p (HD)</option>
                <option value="480p">480p (SD)</option>
                <option value="360p">360p (Low)</option>
              </>
            ) : (
              <>
                <option value="320kbps">320 kbps (High)</option>
                <option value="256kbps">256 kbps (Medium)</option>
                <option value="128kbps">128 kbps (Low)</option>
              </>
            )}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-orange-600 hover:from-purple-700 hover:to-orange-700 text-white font-medium py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              <span>Start Download</span>
            </>
          )}
        </button>
      </form>

      {/* Platform info */}
      <div className="mt-6 p-4 bg-gray-800/30 rounded-lg border border-gray-700">
        <h3 className="text-sm font-medium text-gray-300 mb-2">Supported Platforms</h3>
        <div className="flex items-center space-x-4 text-xs text-gray-400">
          <div className="flex items-center space-x-1">
            <Youtube className="w-4 h-4 text-red-500" />
            <span>YouTube</span>
          </div>
          <div className="flex items-center space-x-1">
            <Instagram className="w-4 h-4 text-pink-500" />
            <span>Instagram</span>
          </div>
        </div>
      </div>
    </div>
  );
};