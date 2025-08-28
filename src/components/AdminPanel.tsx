import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useDownloads } from '../contexts/DownloadContext';
import { 
  Users, 
  Download, 
  BarChart3, 
  Settings, 
  Shield,
  TrendingUp,
  Activity,
  HardDrive
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const { user } = useAuth();
  const { downloads } = useDownloads();
  const [activeTab, setActiveTab] = useState('overview');

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-400">You don't have permission to access this area</p>
        </div>
      </div>
    );
  }

  const stats = {
    totalUsers: 1247,
    totalDownloads: downloads.length + 5432,
    activeDownloads: downloads.filter(d => d.status === 'processing').length + 23,
    storageUsed: '2.4 TB',
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="w-8 h-8 text-orange-500" />
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <p className="text-gray-400">Manage your SpookyDL platform</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-black/40 backdrop-blur-sm rounded-xl border border-orange-500/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-2xl font-bold text-white">{stats.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <div className="flex items-center mt-2 text-green-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              +12% this month
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-sm rounded-xl border border-orange-500/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Downloads</p>
                <p className="text-2xl font-bold text-white">{stats.totalDownloads.toLocaleString()}</p>
              </div>
              <Download className="w-8 h-8 text-purple-500" />
            </div>
            <div className="flex items-center mt-2 text-green-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              +8% this week
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-sm rounded-xl border border-orange-500/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Downloads</p>
                <p className="text-2xl font-bold text-white">{stats.activeDownloads}</p>
              </div>
              <Activity className="w-8 h-8 text-orange-500" />
            </div>
            <div className="flex items-center mt-2 text-yellow-400 text-sm">
              <Activity className="w-4 h-4 mr-1" />
              Real-time
            </div>
          </div>

          <div className="bg-black/40 backdrop-blur-sm rounded-xl border border-orange-500/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Storage Used</p>
                <p className="text-2xl font-bold text-white">{stats.storageUsed}</p>
              </div>
              <HardDrive className="w-8 h-8 text-red-500" />
            </div>
            <div className="flex items-center mt-2 text-red-400 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              78% capacity
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl border border-orange-500/20 overflow-hidden">
          <div className="border-b border-gray-700">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-all ${
                      activeTab === tab.id
                        ? 'border-orange-500 text-orange-400'
                        : 'border-transparent text-gray-400 hover:text-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-white">Platform Overview</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-3">Recent Activity</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-400">
                        <span>New user registrations today</span>
                        <span className="text-green-400">+24</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Downloads completed today</span>
                        <span className="text-blue-400">1,234</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Failed downloads today</span>
                        <span className="text-red-400">12</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-3">System Health</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-400">
                        <span>Server uptime</span>
                        <span className="text-green-400">99.9%</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Average response time</span>
                        <span className="text-green-400">245ms</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Queue length</span>
                        <span className="text-yellow-400">23 jobs</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">User Management</h3>
                <div className="bg-gray-800/30 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-700/50">
                      <tr>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">User</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">Role</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">Downloads</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">Last Active</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                      <tr className="hover:bg-gray-700/30 transition-colors">
                        <td className="py-3 px-4">
                          <div className="text-white font-medium">{user.username}</div>
                          <div className="text-gray-400 text-sm">{user.email}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-medium">
                            {user.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-300">{downloads.length}</td>
                        <td className="py-3 px-4 text-gray-400">Just now</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'downloads' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Download Management</h3>
                <div className="space-y-4">
                  {downloads.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      No downloads to display
                    </div>
                  ) : (
                    downloads.map((download) => (
                      <div
                        key={download.id}
                        className="bg-gray-800/30 rounded-lg border border-gray-700 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {getStatusIcon(download.status)}
                            <div>
                              <h4 className="text-white font-medium">{download.title}</h4>
                              <p className="text-gray-400 text-sm">{download.url}</p>
                            </div>
                          </div>
                          <div className="text-right text-sm text-gray-400">
                            <div>{download.format.toUpperCase()} • {download.quality}</div>
                            <div>{new Date(download.createdAt).toLocaleString()}</div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">System Settings</h3>
                <div className="space-y-6">
                  <div className="bg-gray-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-3">Download Limits</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Max concurrent downloads</span>
                        <input 
                          type="number" 
                          defaultValue="5" 
                          className="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                        />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Max file size (MB)</span>
                        <input 
                          type="number" 
                          defaultValue="500" 
                          className="w-20 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-3">Security</h4>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-gray-300">Require authentication for downloads</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-gray-300">Enable rate limiting</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};