import React, { useState } from 'react';
import { 
  RefreshCw,
  Upload, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Image, 
  Video, 
  FileText, 
  Trash2, 
  Edit,
  Download,
  Eye,
  Plus,
  Folder
} from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import LoadingSpinner from '../ui/LoadingSpinner';

const MediaLibrary = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const [mediaItems] = useState([
    {
      id: 1,
      name: 'hero-image-1.jpg',
      type: 'image',
      category: 'Homepage',
      size: '2.4 MB',
      dimensions: '1920x1080',
      url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg',
      uploaded_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      name: 'classroom-construction.jpg',
      type: 'image',
      category: 'Appeals',
      size: '1.8 MB',
      dimensions: '1600x900',
      url: 'https://images.pexels.com/photos/5427673/pexels-photo-5427673.jpeg',
      uploaded_at: '2024-01-14T15:45:00Z'
    },
    {
      id: 3,
      name: 'annual-report-2023.pdf',
      type: 'document',
      category: 'Reports',
      size: '5.2 MB',
      dimensions: null,
      url: '#',
      uploaded_at: '2024-01-13T09:15:00Z'
    },
    {
      id: 4,
      name: 'volunteer-training.mp4',
      type: 'video',
      category: 'Training',
      size: '45.6 MB',
      dimensions: '1280x720',
      url: '#',
      uploaded_at: '2024-01-12T14:20:00Z'
    }
  ]);

  const categories = ['All', 'Homepage', 'Appeals', 'Reports', 'Training', 'Events', 'Partners'];
  const types = ['All', 'Image', 'Video', 'Document'];

  const handleUpload = () => {
    setLoading(true);
    // Simulate upload
    setTimeout(() => {
      setLoading(false);
      showSuccess('Files uploaded successfully!');
    }, 2000);
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image':
        return <Image className="w-6 h-6 text-blue-600" />;
      case 'video':
        return <Video className="w-6 h-6 text-purple-600" />;
      case 'document':
        return <FileText className="w-6 h-6 text-green-600" />;
      default:
        return <FileText className="w-6 h-6 text-gray-600" />;
    }
  };

  const filteredItems = mediaItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesType = typeFilter === 'all' || item.type.toLowerCase() === typeFilter.toLowerCase();
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const renderGridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredItems.map((item) => (
        <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group hover:shadow-md transition-shadow duration-200">
          <div className="relative h-48 bg-gray-100 flex items-center justify-center">
            {item.type === 'image' ? (
              <img
                src={item.url}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center space-y-2">
                {getFileIcon(item.type)}
                <span className="text-sm text-gray-600 uppercase">{item.type}</span>
              </div>
            )}
            
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center space-x-2">
              {loading && (
                <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
                  <LoadingSpinner size="md" />
                </div>
              )}
              <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                <Eye className="w-4 h-4 text-gray-700" />
              </button>
              <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                <Download className="w-4 h-4 text-gray-700" />
              </button>
              <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                <Edit className="w-4 h-4 text-gray-700" />
              </button>
              <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="font-medium text-gray-800 truncate mb-1">{item.name}</h3>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className="bg-gray-100 px-2 py-1 rounded text-xs">{item.category}</span>
              <span>{item.size}</span>
            </div>
            {item.dimensions && (
              <p className="text-xs text-gray-500 mt-1">{item.dimensions}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              {new Date(item.uploaded_at).toLocaleDateString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderListView = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              File
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Type
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Category
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Size
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Uploaded
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {filteredItems.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  {item.type === 'image' ? (
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-10 h-10 rounded object-cover mr-3"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center mr-3">
                      {getFileIcon(item.type)}
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-900">{item.name}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="text-sm text-gray-900 capitalize">{item.type}</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                  {item.category}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {item.size}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(item.uploaded_at).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex space-x-2">
                  <button
                    onClick={() => showSuccess('View media feature coming soon!')}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-green-600 hover:text-green-900">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="text-gray-600 hover:text-gray-900">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="text-red-600 hover:text-red-900">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Media Library</h2>
          <p className="text-gray-600">Manage images, videos, and documents</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setLoading(!loading)}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            onClick={() => showSuccess('New folder feature coming soon!')}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Folder className="w-4 h-4" />
            <span>New Folder</span>
          </button>
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 disabled:opacity-50"
          >
            {loading ? <LoadingSpinner size="sm" color="text-white" /> : <Upload className="w-4 h-4" />}
            <span>{loading ? 'Uploading...' : 'Upload Files'}</span>
          </button>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200 border-dashed">
        <div className="text-center">
          {loading && (
            <div className="mb-4">
              <LoadingSpinner size="lg" />
            </div>
          )}
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-800 mb-2">Upload Files</h3>
          <p className="text-gray-600 mb-4">Drag and drop files here, or click to browse</p>
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg"
          >
            {loading ? 'Uploading...' : 'Choose Files'}
          </button>
          <p className="text-sm text-gray-500 mt-2">
            Supported formats: JPG, PNG, GIF, MP4, PDF, DOC (Max 10MB)
          </p>
        </div>
      </div>

      {/* Filters and View Controls */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category} value={category.toLowerCase()}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {types.map((type) => (
                <option key={type} value={type.toLowerCase()}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Media Items */}
      <div>
        {loading && (
          <div className="flex justify-center py-8">
            <LoadingSpinner size="lg" />
          </div>
        )}
        {viewMode === 'grid' ? renderGridView() : renderListView()}
      </div>

      {!loading && filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No files found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default MediaLibrary;