import { useState, useEffect } from 'react';
import { contentService, WebsiteContent } from '../services/contentService';

export const useContent = (sectionKey: string, defaultValue?: string) => {
  const [content, setContent] = useState<WebsiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        const data = await contentService.getContentByKey(sectionKey);
        setContent(data);
      } catch (err: any) {
        setError(err.message);
        console.error(`Error fetching content for ${sectionKey}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [sectionKey]);

  const getValue = () => {
    if (content) {
      switch (content.content_type) {
        case 'text':
          return content.text_content || defaultValue || '';
        case 'image':
          return content.image_url || defaultValue || '';
        case 'url':
          return content.link_url || defaultValue || '';
        case 'json':
          return content.json_content || defaultValue || {};
        default:
          return defaultValue || '';
      }
    }
    return defaultValue || '';
  };

  return {
    content,
    value: getValue(),
    loading,
    error,
    isActive: content?.is_active ?? true
  };
};

export const useMultipleContent = (sectionKeys: string[]) => {
  const [contents, setContents] = useState<Record<string, WebsiteContent>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContents = async () => {
      try {
        setLoading(true);
        const data = await contentService.getContentByKeys(sectionKeys);
        const contentMap = data.reduce((acc, item) => {
          acc[item.section_key] = item;
          return acc;
        }, {} as Record<string, WebsiteContent>);
        setContents(contentMap);
      } catch (err: any) {
        setError(err.message);
        console.error('Error fetching multiple contents:', err);
      } finally {
        setLoading(false);
      }
    };

    if (sectionKeys.length > 0) {
      fetchContents();
    }
  }, [sectionKeys.join(',')]);

  const getValue = (sectionKey: string, defaultValue?: string) => {
    const content = contents[sectionKey];
    if (content) {
      switch (content.content_type) {
        case 'text':
          return content.text_content || defaultValue || '';
        case 'image':
          return content.image_url || defaultValue || '';
        case 'url':
          return content.link_url || defaultValue || '';
        case 'json':
          return content.json_content || defaultValue || {};
        default:
          return defaultValue || '';
      }
    }
    return defaultValue || '';
  };

  return {
    contents,
    getValue,
    loading,
    error
  };
};