import React, { useState, useEffect } from 'react';
import { 
  Edit, 
  Save, 
  Plus, 
  Trash2, 
  Image, 
  Eye, 
  Upload,
  Globe,
  FileText,
  Settings,
  ToggleLeft,
  ToggleRight,
  X,
  MessageSquare
} from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { contentService, WebsiteContent } from '../../services/contentService';
import { appealsService, AppealData } from '../../services/appealsService';
import { partnersCertificationsService, PartnerCertification } from '../../services/partnersCertificationsService';
import { newsEventsService, NewsEvent } from '../../services/newsEventsService';
import { successStoriesService, SuccessStory } from '../../services/successStoriesService';
import { testimonialsService, Testimonial } from '../../services/testimonialsService';
import { useToast } from '../../hooks/useToast';
import LoadingSpinner from '../ui/LoadingSpinner';

const ContentManagement = () => {
  const [activeTab, setActiveTab] = useState('homepage');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [websiteContent, setWebsiteContent] = useState<WebsiteContent[]>([]);
  const [appeals, setAppeals] = useState<AppealData[]>([]);
  const [partners, setPartners] = useState<PartnerCertification[]>([]);
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([]);
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const { showSuccess, showError } = useToast();

  const tabs = [
    { id: 'homepage', name: 'Homepage Content', icon: Globe },
    { id: 'appeals', name: 'Appeals Management', icon: FileText },
    { id: 'partners', name: 'Partners & Certifications', icon: Settings },
    { id: 'news', name: 'News & Events', icon: FileText },
    { id: 'success-stories', name: 'Success Stories', icon: FileText },
    { id: 'testimonials', name: 'Stories of Impact', icon: MessageSquare },
  ];

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      console.log('Fetching data for tab:', activeTab);
      switch (activeTab) {
        case 'homepage':
          const content = await contentService.getAllContent();
          console.log('Homepage content:', content);
          setWebsiteContent(content);
          break;
        case 'appeals':
          const appealsData = await appealsService.getAppeals();
          console.log('Appeals data:', appealsData);
          setAppeals(appealsData);
          break;
        case 'partners':
          const partnersData = await partnersCertificationsService.getAll();
          console.log('Partners data:', partnersData);
          setPartners(partnersData);
          break;
        case 'news':
          const newsData = await newsEventsService.getAll();
          console.log('News data:', newsData);
          setNewsEvents(newsData);
          break;
        case 'success-stories':
          const successStoriesData = await successStoriesService.getAll();
          console.log('Success Stories data:', successStoriesData);
          setSuccessStories(successStoriesData);
          break;
        case 'testimonials':
          const testimonialsData = await testimonialsService.getAll();
          console.log('Testimonials data:', testimonialsData);
          setTestimonials(testimonialsData);
          break;
      }
    } catch (error: any) {
      console.error('Error fetching data:', error);
      showError(`Failed to load ${activeTab} data: ${error.message}`);
      
      // If it's a table doesn't exist error, show specific message
      if (error.message && error.message.includes('relation') && error.message.includes('does not exist')) {
        showError('Database tables are missing. Please run the SQL commands in Supabase first.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveContent = async (sectionKey: string, updates: Partial<WebsiteContent>) => {
    try {
      setLoading(true);
      console.log('Saving content for section:', sectionKey, 'with updates:', updates);
      await contentService.updateContent(sectionKey, updates);
      showSuccess('Content updated successfully! Changes are now live on the website.');
      await fetchData(); // Refresh data
    } catch (error: any) {
      console.error('Error updating content:', error);
      showError(`Failed to update content: ${error.message}`);
      
      // If it's a table doesn't exist error, show specific message
      if (error.message && error.message.includes('relation') && error.message.includes('does not exist')) {
        showError('Database table "website_content" is missing. Please run the SQL commands in Supabase first.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAppeal = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this appeal?')) return;
    
    try {
      setLoading(true);
      await appealsService.deleteAppeal(id);
      showSuccess('Appeal deleted successfully!');
      await fetchData();
    } catch (error: any) {
      showError(`Failed to delete appeal: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePartner = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this partner/certification?')) return;
    
    try {
      setLoading(true);
      await partnersCertificationsService.delete(id);
      showSuccess('Partner/Certification deleted successfully!');
      await fetchData();
    } catch (error: any) {
      showError(`Failed to delete partner: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this news/event?')) return;
    
    try {
      setLoading(true);
      await newsEventsService.delete(id);
      showSuccess('News/Event deleted successfully!');
      await fetchData();
    } catch (error: any) {
      showError(`Failed to delete news/event: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSuccessStory = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this success story?')) return;
    
    try {
      setLoading(true);
      await successStoriesService.delete(id);
      showSuccess('Success story deleted successfully!');
      await fetchData();
    } catch (error: any) {
      showError(`Failed to delete success story: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;
    
    try {
      setLoading(true);
      await testimonialsService.delete(id);
      showSuccess('Testimonial deleted successfully!');
      await fetchData();
    } catch (error: any) {
      showError(`Failed to delete testimonial: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const renderHomepageEditor = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Hero Section</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 ${
                  isEditing 
                    ? 'bg-green-600 hover:bg-green-700 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                <span>{isEditing ? 'Save All Changes' : 'Edit Content'}</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {['hero_title', 'hero_subtitle', 'hero_image', 'hero_button_donate', 'hero_button_learn'].map((key) => {
                const content = websiteContent.find(c => c.section_key === key);
                return (
                  <ContentEditor
                    key={key}
                    sectionKey={key}
                    content={content}
                    isEditing={isEditing}
                    onSave={handleSaveContent}
                  />
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Impact Statistics</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['hero_stat_students', 'hero_stat_schools', 'hero_stat_years'].map((key) => {
                const content = websiteContent.find(c => c.section_key === key);
                return (
                  <ContentEditor
                    key={key}
                    sectionKey={key}
                    content={content}
                    isEditing={isEditing}
                    onSave={handleSaveContent}
                    compact
                  />
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderAppealsEditor = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Manage Appeals</h3>
            <button 
              onClick={() => {
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Appeal</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {appeals.map((appeal) => (
              <AppealCard
                key={appeal.id}
                appeal={appeal}
                onEdit={(appeal) => {
                  setEditingItem(appeal);
                  setShowAddModal(true);
                }}
                onDelete={() => handleDeleteAppeal(appeal.id)}
                onToggleStatus={async (id, status) => {
                  try {
                    await appealsService.toggleAppealStatus(id, status);
                    showSuccess(`Appeal ${status ? 'activated' : 'deactivated'} successfully!`);
                    await fetchData();
                  } catch (error: any) {
                    showError(`Failed to update appeal status: ${error.message}`);
                  }
                }}
              />
            ))}
          </div>

          {appeals.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No appeals found. Create your first appeal!</p>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderSuccessStoriesEditor = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Manage Success Stories</h3>
            <button 
              onClick={() => {
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Story</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {successStories.map((story) => (
              <SuccessStoryCard
                key={story.id}
                story={story}
                onEdit={(story) => {
                  setEditingItem(story);
                  setShowAddModal(true);
                }}
                onDelete={() => handleDeleteSuccessStory(story.id)}
              />
            ))}
          </div>

          {successStories.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No success stories found. Create your first story!</p>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderTestimonialsEditor = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Manage Stories of Impact</h3>
            <button 
              onClick={() => {
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Testimonial</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                onEdit={(testimonial) => {
                  setEditingItem(testimonial);
                  setShowAddModal(true);
                }}
                onDelete={() => handleDeleteTestimonial(testimonial.id)}
              />
            ))}
          </div>

          {testimonials.length === 0 && (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No testimonials found. Create your first testimonial!</p>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderPartnersEditor = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Manage Partners & Certifications</h3>
            <button 
              onClick={() => {
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Partner</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                onEdit={(partner) => {
                  setEditingItem(partner);
                  setShowAddModal(true);
                }}
                onDelete={() => handleDeletePartner(partner.id)}
                onToggleStatus={async (id, status) => {
                  try {
                    await partnersCertificationsService.toggleStatus(id, status);
                    showSuccess(`Partner ${status ? 'activated' : 'deactivated'} successfully!`);
                    await fetchData();
                  } catch (error: any) {
                    showError(`Failed to update partner status: ${error.message}`);
                  }
                }}
              />
            ))}
          </div>

          {partners.length === 0 && (
            <div className="text-center py-12">
              <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No partners found. Add your first partner!</p>
            </div>
          )}
        </>
      )}
    </div>
  );

  const renderNewsEditor = () => (
    <div className="space-y-6">
      {loading ? (
        <div className="flex justify-center py-8">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Manage News & Events</h3>
            <button 
              onClick={() => {
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add News/Event</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {newsEvents.map((item) => (
              <NewsCard
                key={item.id}
                newsItem={item}
                onEdit={(item) => {
                  setEditingItem(item);
                  setShowAddModal(true);
                }}
                onDelete={() => handleDeleteNews(item.id)}
                onToggleStatus={async (id, status) => {
                  try {
                    await newsEventsService.toggleStatus(id, status);
                    showSuccess(`News/Event ${status ? 'activated' : 'deactivated'} successfully!`);
                    await fetchData();
                  } catch (error: any) {
                    showError(`Failed to update status: ${error.message}`);
                  }
                }}
              />
            ))}
          </div>

          {newsEvents.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No news or events found. Create your first post!</p>
            </div>
          )}
        </>
      )}
    </div>
  );

  // Content Editor Component
  const ContentEditor = ({ sectionKey, content, isEditing, onSave, compact = false }: {
    sectionKey: string;
    content?: WebsiteContent;
    isEditing: boolean;
    onSave: (key: string, updates: Partial<WebsiteContent>) => void;
    compact?: boolean;
  }) => {
    const [value, setValue] = useState(content?.text_content || content?.image_url || content?.link_url || '');
    const [contentType, setContentType] = useState<'text' | 'image' | 'url'>(content?.content_type as any || 'text');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
      setValue(content?.text_content || content?.image_url || content?.link_url || '');
      setContentType(content?.content_type as any || 'text');
    }, [content]);

    const handleSave = async () => {
      setSaving(true);
      const updates: Partial<WebsiteContent> = {
        content_type: contentType,
        is_active: true
      };

      if (contentType === 'text') {
        updates.text_content = value;
      } else if (contentType === 'image') {
        updates.image_url = value;
      } else if (contentType === 'url') {
        updates.link_url = value;
      }

      await onSave(sectionKey, updates);
      setSaving(false);
    };

    const formatLabel = (key: string) => {
      return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    return (
      <div className={compact ? 'space-y-2' : 'space-y-4'}>
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">
            {formatLabel(sectionKey)}
          </label>
          {content && (
            <button
              onClick={async () => {
                try {
                  await onSave(sectionKey, { is_active: !content.is_active });
                } catch (error) {
                  // Error handled by parent
                }
              }}
              className="flex items-center space-x-1 text-sm"
            >
              {content.is_active ? (
                <ToggleRight className="w-4 h-4 text-green-600" />
              ) : (
                <ToggleLeft className="w-4 h-4 text-gray-400" />
              )}
              <span className={content.is_active ? 'text-green-600' : 'text-gray-400'}>
                {content.is_active ? 'Active' : 'Inactive'}
              </span>
            </button>
          )}
        </div>

        {isEditing && (
          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value as 'text' | 'image' | 'url')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="text">Text</option>
            <option value="image">Image URL</option>
            <option value="url">Link URL</option>
          </select>
        )}

        {contentType === 'text' && !compact ? (
          <ReactQuill
            value={value}
            onChange={setValue}
            readOnly={!isEditing}
            theme="snow"
            modules={{
              toolbar: isEditing ? [
                ['bold', 'italic', 'underline'],
                ['link'],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                ['clean']
              ] : false
            }}
          />
        ) : (
          <input
            type={contentType === 'image' || contentType === 'url' ? 'url' : 'text'}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={!isEditing}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
            placeholder={`Enter ${contentType}...`}
          />
        )}

        {isEditing && (
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-3 py-1 rounded text-sm flex items-center space-x-1"
          >
            {saving ? <LoadingSpinner size="sm" color="text-white" /> : <Save className="w-3 h-3" />}
            <span>Save</span>
          </button>
        )}
      </div>
    );
  };

  // Appeal Card Component
  const AppealCard = ({ appeal, onEdit, onDelete, onToggleStatus }: {
    appeal: AppealData;
    onEdit: (appeal: AppealData) => void;
    onDelete: () => void;
    onToggleStatus: (id: string, status: boolean) => void;
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-semibold text-gray-800">{appeal.title}</h4>
        <div className="flex space-x-2">
          <button
            onClick={() => onToggleStatus(appeal.id, !appeal.is_active)}
            className="flex items-center space-x-1 text-sm"
          >
            {appeal.is_active ? (
              <ToggleRight className="w-4 h-4 text-green-600" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-gray-400" />
            )}
          </button>
          <button onClick={() => onEdit(appeal)} className="text-blue-600 hover:text-blue-700">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <img
        src={appeal.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg'}
        alt={appeal.title}
        className="w-full h-32 object-cover rounded-lg mb-4"
      />
      
      <p className="text-gray-600 text-sm mb-4">{appeal.description}</p>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>Target: PKR {appeal.target_amount.toLocaleString()}</span>
          <span>Raised: PKR {appeal.current_raised.toLocaleString()}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-500 h-2 rounded-full"
            style={{ width: `${Math.min((appeal.current_raised / appeal.target_amount) * 100, 100)}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-center">
          <span className={`px-2 py-1 text-xs rounded-full ${
            appeal.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {appeal.is_active ? 'Active' : 'Inactive'}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round((appeal.current_raised / appeal.target_amount) * 100)}% Complete
          </span>
        </div>
      </div>
    </div>
  );

  // Partner Card Component  
  const PartnerCard = ({ partner, onEdit, onDelete, onToggleStatus }: {
    partner: PartnerCertification;
    onEdit: (partner: PartnerCertification) => void;
    onDelete: () => void;
    onToggleStatus: (id: string, status: boolean) => void;
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-semibold text-gray-800">{partner.name}</h4>
        <div className="flex space-x-2">
          <button
            onClick={() => onToggleStatus(partner.id, !partner.is_active)}
            className="flex items-center space-x-1 text-sm"
          >
            {partner.is_active ? (
              <ToggleRight className="w-4 h-4 text-green-600" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-gray-400" />
            )}
          </button>
          <button onClick={() => onEdit(partner)} className="text-blue-600 hover:text-blue-700">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <img
        src={partner.logo_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'}
        alt={partner.name}
        className="w-full h-24 object-cover rounded-lg mb-4"
      />
      
      <div className="space-y-2">
        <span className={`px-2 py-1 text-xs rounded-full ${
          partner.type === 'partner' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
        }`}>
          {partner.type}
        </span>
        
        <p className="text-gray-600 text-sm">{partner.description || 'No description provided'}</p>
      </div>
    </div>
  );

  // News Card Component
  const NewsCard = ({ newsItem, onEdit, onDelete, onToggleStatus }: {
    newsItem: NewsEvent;
    onEdit: (item: NewsEvent) => void;
    onDelete: () => void;
    onToggleStatus: (id: string, status: boolean) => void;
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-semibold text-gray-800">{newsItem.title}</h4>
        <div className="flex space-x-2">
          <button
            onClick={() => onToggleStatus(newsItem.id, !newsItem.is_active)}
            className="flex items-center space-x-1 text-sm"
          >
            {newsItem.is_active ? (
              <ToggleRight className="w-4 h-4 text-green-600" />
            ) : (
              <ToggleLeft className="w-4 h-4 text-gray-400" />
            )}
          </button>
          <button onClick={() => onEdit(newsItem)} className="text-blue-600 hover:text-blue-700">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <img
        src={newsItem.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg'}
        alt={newsItem.title}
        className="w-full h-32 object-cover rounded-lg mb-4"
      />
      
      <div className="space-y-2">
        <span className={`px-2 py-1 text-xs rounded-full ${
          newsItem.type === 'news' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
        }`}>
          {newsItem.type}
        </span>
        
        <p className="text-gray-600 text-sm">{newsItem.excerpt || newsItem.content.substring(0, 100) + '...'}</p>
        <p className="text-gray-500 text-xs">Date: {new Date(newsItem.date).toLocaleDateString()}</p>
      </div>
    </div>
  );

  // Success Story Card Component
  const SuccessStoryCard = ({ story, onEdit, onDelete }: {
    story: SuccessStory;
    onEdit: (story: SuccessStory) => void;
    onDelete: () => void;
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-semibold text-gray-800">{story.title}</h4>
        <div className="flex space-x-2">
          <button onClick={() => onEdit(story)} className="text-blue-600 hover:text-blue-700">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <img
        src={story.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg'}
        alt={story.title}
        className="w-full h-32 object-cover rounded-lg mb-4"
      />
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{story.description}</p>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
            {story.category}
          </span>
          <span className="text-sm text-gray-500">{story.read_time}</span>
        </div>
        {story.featured && (
          <div className="flex items-center space-x-1">
            <span className="text-yellow-600">⭐</span>
            <span className="text-sm text-yellow-700 font-medium">Featured Story</span>
          </div>
        )}
        <div className="text-xs text-gray-500">
          Created: {new Date(story.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );

  // Testimonial Card Component
  const TestimonialCard = ({ testimonial, onEdit, onDelete }: {
    testimonial: Testimonial;
    onEdit: (testimonial: Testimonial) => void;
    onDelete: () => void;
  }) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-semibold text-gray-800">{testimonial.name}</h4>
        <div className="flex space-x-2">
          <button onClick={() => onEdit(testimonial)} className="text-blue-600 hover:text-blue-700">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={onDelete} className="text-red-600 hover:text-red-700">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center mb-4">
        <img
          src={testimonial.image_url}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover mr-4"
        />
        <div>
          <p className="font-medium text-gray-800">{testimonial.role}</p>
          <p className="text-sm text-gray-600">{testimonial.location}</p>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">"{testimonial.content}"</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {[...Array(testimonial.rating)].map((_, i) => (
            <span key={i} className="text-yellow-400">⭐</span>
          ))}
        </div>
        <div className="text-xs text-gray-500">
          Created: {new Date(testimonial.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Content Management</h2>
          <p className="text-gray-600">Manage all website content and sections - changes reflect instantly on the live site</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => window.open('/', '_blank')}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Eye className="w-4 h-4" />
            <span>Preview Website</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div>
        {activeTab === 'homepage' && renderHomepageEditor()}
        {activeTab === 'appeals' && renderAppealsEditor()}
        {activeTab === 'partners' && renderPartnersEditor()}
        {activeTab === 'news' && renderNewsEditor()}
        {activeTab === 'success-stories' && renderSuccessStoriesEditor()}
        {activeTab === 'testimonials' && renderTestimonialsEditor()}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <AddEditModal
          type={activeTab}
          item={editingItem}
          onClose={() => {
            setShowAddModal(false);
            setEditingItem(null);
          }}
          onSave={async (data) => {
            try {
              setLoading(true);
              if (activeTab === 'appeals') {
                if (editingItem) {
                  await appealsService.updateAppeal(editingItem.id, data);
                  showSuccess('Appeal updated successfully!');
                } else {
                  await appealsService.createAppeal(data);
                  showSuccess('Appeal created successfully!');
                }
              } else if (activeTab === 'partners') {
                if (editingItem) {
                  await partnersCertificationsService.update(editingItem.id, data);
                  showSuccess('Partner updated successfully!');
                } else {
                  await partnersCertificationsService.create(data);
                  showSuccess('Partner created successfully!');
                }
              } else if (activeTab === 'news') {
                if (editingItem) {
                  await newsEventsService.update(editingItem.id, data);
                  showSuccess('News/Event updated successfully!');
                } else {
                  await newsEventsService.create(data);
                  showSuccess('News/Event created successfully!');
                }
              } else if (activeTab === 'success-stories') {
                if (editingItem) {
                  await successStoriesService.update(editingItem.id, data);
                  showSuccess('Success story updated successfully!');
                } else {
                  await successStoriesService.create(data);
                  showSuccess('Success story created successfully!');
                }
              } else if (activeTab === 'testimonials') {
                if (editingItem) {
                  await testimonialsService.update(editingItem.id, data);
                  showSuccess('Testimonial updated successfully!');
                } else {
                  await testimonialsService.create(data);
                  showSuccess('Testimonial created successfully!');
                }
              }
              
              setShowAddModal(false);
              setEditingItem(null);
              await fetchData();
            } catch (error: any) {
              showError(`Failed to save: ${error.message}`);
            } finally {
              setLoading(false);
            }
          }}
        />
      )}
    </div>
  );
};

// Add/Edit Modal Component
const AddEditModal = ({ type, item, onClose, onSave }: {
  type: string;
  item: any;
  onClose: () => void;
  onSave: (data: any) => void;
}) => {
  const [formData, setFormData] = useState(item || {});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSave(formData);
    setSaving(false);
  };

  const renderForm = () => {
    switch (type) {
      case 'appeals':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
              <input
                type="url"
                value={formData.image_url || ''}
                onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Amount</label>
                <input
                  type="number"
                  value={formData.target_amount || ''}
                  onChange={(e) => setFormData({...formData, target_amount: parseFloat(e.target.value)})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Raised</label>
                <input
                  type="number"
                  value={formData.current_raised || 0}
                  onChange={(e) => setFormData({...formData, current_raised: parseFloat(e.target.value)})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </>
        );
      case 'partners':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={formData.type || 'partner'}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="partner">Partner</option>
                <option value="certification">Certification</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
              <input
                type="url"
                value={formData.logo_url || ''}
                onChange={(e) => setFormData({...formData, logo_url: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Website URL</label>
              <input
                type="url"
                value={formData.website_url || ''}
                onChange={(e) => setFormData({...formData, website_url: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </>
        );
      case 'news':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={formData.type || 'news'}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="news">News</option>
                <option value="event">Event</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={formData.content || ''}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
              <input
                type="url"
                value={formData.image_url || ''}
                onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={formData.date || ''}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </>
        );
      case 'success-stories':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
              <input
                type="url"
                value={formData.image_url || ''}
                onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category || 'Education'}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Education">Education</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Women Empowerment">Women Empowerment</option>
                  <option value="Community Development">Community Development</option>
                  <option value="Orphan Care">Orphan Care</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Read Time</label>
                <input
                  type="text"
                  value={formData.read_time || '5 min read'}
                  onChange={(e) => setFormData({...formData, read_time: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 5 min read"
                />
              </div>
            </div>
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.featured || false}
                  onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Featured Story</span>
              </label>
            </div>
          </>
        );
      case 'testimonials':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <input
                  type="text"
                  value={formData.role || ''}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Parent, Student, Teacher"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location || ''}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., Karachi, Lahore"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Profile Image URL</label>
              <input
                type="url"
                value={formData.image_url || ''}
                onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Testimonial Content</label>
              <textarea
                value={formData.content || ''}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter the testimonial quote..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating (1-5 stars)</label>
              <select
                value={formData.rating || 5}
                onChange={(e) => setFormData({...formData, rating: parseInt(e.target.value)})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value={1}>1 Star</option>
                <option value={2}>2 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={5}>5 Stars</option>
              </select>
            </div>
            <div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.is_active || false}
                  onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Active</span>
              </label>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">
              {item ? 'Edit' : 'Add New'} {
                type === 'appeals' ? 'Appeal' : 
                type === 'partners' ? 'Partner' : 
                type === 'success-stories' ? 'Success Story' :
                type === 'testimonials' ? 'Testimonial' :
                'News/Event'
              }
            </h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {renderForm()}
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              {saving ? <LoadingSpinner size="sm" color="text-white" /> : <Save className="w-4 h-4" />}
              <span>{saving ? 'Saving...' : 'Save'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContentManagement;