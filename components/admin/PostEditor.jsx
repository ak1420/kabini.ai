"use client";

import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import {
  EyeIcon,
  DocumentTextIcon,
  PhotoIcon,
  TagIcon,
  CalendarIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

export default function PostEditor({ post, onSave, isLoading = false, mode = 'edit' }) {
  const [formData, setFormData] = useState({
    title: post.title || '',
    description: post.description || '',
    content: post.content || '',
    tags: Array.isArray(post.tags) ? post.tags.join(', ') : (post.tags || ''),
    coverImage: post.coverImage || '',
    seoTitle: post.seoTitle || '',
    seoDescription: post.seoDescription || '',
    keywords: Array.isArray(post.keywords) ? post.keywords.join(', ') : (post.keywords || ''),
    isDraft: post.draft || false,
    date: post.date ? new Date(post.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    author: post.author || '',
    socialImage: post.socialImage || '',
    twitterCard: post.twitterCard || 'summary_large_image',
    canonicalUrl: post.canonicalUrl || ''
  });
  
  const [activeTab, setActiveTab] = useState('content');
  const [isPreview, setIsPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedPost = {
        title: formData.title,
        description: formData.description,
        content: formData.content,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        coverImage: formData.coverImage,
        seoTitle: formData.seoTitle,
        seoDescription: formData.seoDescription,
        keywords: formData.keywords.split(',').map(keyword => keyword.trim()).filter(Boolean),
        draft: formData.isDraft,
        date: formData.date,
        author: formData.author,
        socialImage: formData.socialImage,
        twitterCard: formData.twitterCard,
        canonicalUrl: formData.canonicalUrl
      };
      
      await onSave(updatedPost);
    } catch (error) {
      console.error('Error saving post:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'content', name: 'Content', icon: DocumentTextIcon },
    { id: 'settings', name: 'Settings', icon: GlobeAltIcon },
    { id: 'seo', name: 'SEO', icon: TagIcon }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Tab Navigation */}
            <nav className="flex space-x-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="flex items-center space-x-3">
            {activeTab === 'content' && (
              <button
                onClick={() => setIsPreview(!isPreview)}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isPreview
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <EyeIcon className="w-4 h-4 mr-2" />
                {isPreview ? 'Edit' : 'Preview'}
              </button>
            )}
            
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                formData.isDraft
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-green-100 text-green-800'
              }`}>
                {formData.isDraft ? 'Draft' : 'Published'}
              </span>
              
              <Button
                onClick={handleSave}
                disabled={isSaving || isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isSaving || isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'content' && (
          <div className="space-y-6">
            {/* Title */}
            <div>
              <Label htmlFor="title">Post Title</Label>
              <Input
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter your post title"
                className="mt-1 text-lg font-semibold"
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                rows={3}
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Brief description of your post"
                className="mt-1"
              />
            </div>

            {/* Content Editor */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label htmlFor="content">Content</Label>
                <span className="text-sm text-gray-500">
                  {formData.content.length} characters
                </span>
              </div>
              
              {isPreview ? (
                <div className="border border-gray-200 rounded-lg p-6 min-h-96 bg-gray-50">
                  <div className="prose max-w-none">
                    <h1>{formData.title}</h1>
                    <div className="whitespace-pre-wrap">{formData.content}</div>
                  </div>
                </div>
              ) : (
                <Textarea
                  id="content"
                  name="content"
                  rows={20}
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Write your post content in Markdown..."
                  className="mt-1 font-mono text-sm"
                />
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Publication Date */}
              <div>
                <Label htmlFor="date">Publication Date</Label>
                <Input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="mt-1"
                />
              </div>

              {/* Status */}
              <div>
                <Label>Publication Status</Label>
                <div className="mt-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="isDraft"
                      checked={formData.isDraft}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Save as draft</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Cover Image */}
            <div>
              <Label htmlFor="coverImage">Cover Image URL</Label>
              <div className="mt-1 flex items-center space-x-3">
                <div className="flex-1">
                  <Input
                    id="coverImage"
                    name="coverImage"
                    type="url"
                    value={formData.coverImage}
                    onChange={handleInputChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <PhotoIcon className="w-4 h-4 mr-2" />
                  Upload
                </Button>
              </div>
              {formData.coverImage && (
                <div className="mt-3">
                  <img
                    src={formData.coverImage}
                    alt="Cover preview"
                    className="w-full h-48 object-cover rounded-lg border border-gray-200"
                  />
                </div>
              )}
            </div>

            {/* Tags */}
            <div>
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                name="tags"
                type="text"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="AI, Shopify, SEO (comma separated)"
                className="mt-1"
              />
              <p className="text-sm text-gray-500 mt-1">
                Separate multiple tags with commas
              </p>
            </div>

            {/* Author */}
            <div>
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                name="author"
                type="text"
                value={formData.author}
                onChange={handleInputChange}
                placeholder="Author name"
                className="mt-1"
              />
            </div>
          </div>
        )}

        {activeTab === 'seo' && (
          <div className="space-y-6">
            {/* SEO Title */}
            <div>
              <Label htmlFor="seoTitle">SEO Title</Label>
              <Input
                id="seoTitle"
                name="seoTitle"
                type="text"
                value={formData.seoTitle}
                onChange={handleInputChange}
                placeholder="Custom title for search engines"
                className="mt-1"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.seoTitle.length}/60 characters (recommended)
              </p>
            </div>

            {/* SEO Description */}
            <div>
              <Label htmlFor="seoDescription">SEO Description</Label>
              <Textarea
                id="seoDescription"
                name="seoDescription"
                rows={3}
                value={formData.seoDescription}
                onChange={handleInputChange}
                placeholder="Custom description for search engines"
                className="mt-1"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.seoDescription.length}/160 characters (recommended)
              </p>
            </div>

            {/* Keywords */}
            <div>
              <Label htmlFor="keywords">Keywords</Label>
              <Input
                id="keywords"
                name="keywords"
                type="text"
                value={formData.keywords}
                onChange={handleInputChange}
                placeholder="keyword1, keyword2, keyword3"
                className="mt-1"
              />
              <p className="text-sm text-gray-500 mt-1">
                Separate keywords with commas for better SEO
              </p>
            </div>

            {/* SEO Preview */}
            <div>
              <Label>Search Engine Preview</Label>
              <div className="mt-2 p-4 border border-gray-200 rounded-lg bg-gray-50">
                <div className="text-blue-600 text-lg font-medium hover:underline cursor-pointer">
                  {formData.seoTitle || formData.title || 'Your Post Title'}
                </div>
                <div className="text-green-700 text-sm">
                  https://kabini.ai/blog/{post.slug}
                </div>
                <div className="text-gray-600 text-sm mt-1">
                  {formData.seoDescription || formData.description || 'Your post description will appear here...'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}