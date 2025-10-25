import React, { useState, useEffect } from 'react';

const ContentManagement = () => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pages');

  useEffect(() => {
    fetchContent();
  }, [activeTab]);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/content?type=${activeTab}`);
      const data = await response.json();
      
      if (data.success) {
        setContent(data.data);
      }
    } catch (error) {
      console.error('Error fetching content:', error);
      // Fallback to mock data
      setContent([
        {
          _id: '1',
          title: 'About Us',
          slug: 'about-us',
          type: 'page',
          status: 'published',
          lastUpdated: new Date('2023-11-01'),
          views: 1245
        },
        {
          _id: '2',
          title: 'Privacy Policy',
          slug: 'privacy-policy',
          type: 'page',
          status: 'published',
          lastUpdated: new Date('2023-10-15'),
          views: 567
        },
        {
          _id: '3',
          title: 'Summer Collection Launch',
          slug: 'summer-collection-launch',
          type: 'blog',
          status: 'published',
          lastUpdated: new Date('2023-11-10'),
          views: 2890
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-200 h-20 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600 mt-1">Manage your website content and pages</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 font-medium">
          + Create New
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
        {['pages', 'blog', 'faq', 'banners'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content List */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800">
            {activeTab === 'pages' && 'Website Pages'}
            {activeTab === 'blog' && 'Blog Posts'}
            {activeTab === 'faq' && 'FAQ Sections'}
            {activeTab === 'banners' && 'Marketing Banners'}
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {content.map((item) => (
            <div key={item._id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
                    {item.type === 'page' ? '📄' : item.type === 'blog' ? '📝' : '❓'}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">/{item.slug}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 text-xs rounded-full ${
                    item.status === 'published' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">
                      Updated {formatDate(item.lastUpdated)}
                    </div>
                    {item.views && (
                      <div className="text-xs text-gray-400">
                        {item.views.toLocaleString()} views
                      </div>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                      Edit
                    </button>
                    <button className="text-pink-600 hover:text-pink-700 text-sm font-medium">
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
          <div className="text-2xl font-bold">{content.length}</div>
          <div className="text-sm opacity-90">Total {activeTab}</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {content.filter(c => c.status === 'published').length}
          </div>
          <div className="text-sm text-gray-600">Published</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {content.filter(c => c.status === 'draft').length}
          </div>
          <div className="text-sm text-gray-600">Drafts</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {content.reduce((sum, item) => sum + (item.views || 0), 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Total Views</div>
        </div>
      </div>
    </div>
  );
};

export default ContentManagement;