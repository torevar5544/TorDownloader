import React from 'react';
import { useDownloads } from '../contexts/DownloadContext';
import { Download, Clock, CheckCircle, XCircle, Loader2, FileDown } from 'lucide-react';

export const DownloadHistory: React.FC = () => {
  const { downloads } = useDownloads();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'processing':
        return <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-400';
      case 'processing':
        return 'text-blue-400';
      case 'completed':
        return 'text-green-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return 'Unknown';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  if (downloads.length === 0) {
    return (
      <div className="bg-black/40 backdrop-blur-sm rounded-2xl border border-orange-500/20 p-8 text-center">
        <Download className="w-12 h-12 text-gray-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-300 mb-2">No downloads yet</h3>
        <p className="text-gray-500">Start by pasting a URL above</p>
      </div>
    );
  }

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-2xl border border-orange-500/20 p-8">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
        <FileDown className="w-6 h-6 text-orange-500" />
        <span>Download History</span>
      </h2>

      <div className="space-y-4">
        {downloads.map((download) => (
          <div
            key={download.id}
            className="bg-gray-800/30 rounded-lg border border-gray-700 p-4 hover:border-orange-500/30 transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  {getStatusIcon(download.status)}
                  <h3 className="text-white font-medium truncate">{download.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full bg-gray-700 ${getStatusColor(download.status)}`}>
                    {download.status}
                  </span>
                </div>
                
                <div className="text-sm text-gray-400 space-y-1">
                  <p className="truncate">{download.url}</p>
                  <div className="flex items-center space-x-4">
                    <span className="capitalize">{download.platform}</span>
                    <span className="uppercase">{download.format}</span>
                    <span>{download.quality}</span>
                    {download.fileSize && (
                      <span>{formatFileSize(download.fileSize)}</span>
                    )}
                  </div>
                  <p>{new Date(download.createdAt).toLocaleString()}</p>
                </div>
              </div>

              {download.status === 'completed' && (
                <button className="ml-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105">
                  Download
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};