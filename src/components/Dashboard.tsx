import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { DownloadForm } from './DownloadForm';
import { DownloadHistory } from './DownloadHistory';
import { AdminPanel } from './AdminPanel';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === 'admin') {
    return <AdminPanel />;
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Welcome section */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, <span className="text-orange-400">{user?.username}</span>
          </h1>
          <p className="text-gray-400">Download your favorite content from the digital realm</p>
        </div>

        {/* Download form */}
        <DownloadForm />

        {/* Download history */}
        <DownloadHistory />
      </div>
    </div>
  );
};