"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '../../../../../components/ui/button';
import Link from 'next/link';

export default function EditPostPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const loadPost = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/admin/posts/${params.slug}`, {
          credentials: 'include'
        });
        
        if (response.status === 401) {
          router.push('/admin/login');
          return;
        }
        
        const data = await response.json();
        if (response.ok && data.success) {
          setPost(data.post);
        } else {
          setError(data.message || 'Post not found');
        }
      } catch (err) {
        setError('Failed to load post');
        console.error('Error loading post:', err);
      } finally {
        setIsLoading(false);
      }
    };

    if (params.slug) {
      loadPost();
    }
  }, [params.slug, router]);

  const handleSave = async (updatedPost) => {
    try {
      setIsSaving(true);
      setSaveMessage('');
      
      const response = await fetch(`/api/admin/posts/${params.slug}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(updatedPost),
      });

      if (response.status === 401) {
        router.push('/admin/login');
        return;
      }

      const data = await response.json();
      
      if (response.ok && data.success) {
        setSaveMessage('Post saved successfully!');
        // Update local post state
        setPost(updatedPost);
        
        // Clear success message after 3 seconds
        setTimeout(() => setSaveMessage(''), 3000);
      } else {
        setError(data.message || 'Failed to save post');
      }
    } catch (error) {
      console.error('Error saving post:', error);
      setError('Failed to save post. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h2>
          <p className="text-gray-600 mb-6">{error || "The post you're looking for doesn't exist."}</p>
          <Link href="/admin/posts">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Back to Posts
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/admin/posts">
                <Button variant="outline" size="sm">
                  <ArrowLeftIcon className="w-4 h-4 mr-2" />
                  Back to Posts
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Edit Post</h1>
                <p className="text-sm text-gray-500">{post.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {saveMessage && (
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-md text-sm">
                  {saveMessage}
                </div>
              )}
              {error && (
                <div className="bg-red-100 text-red-800 px-3 py-1 rounded-md text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Editor */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <PostEditor 
            post={post} 
            onSave={handleSave} 
            isLoading={isSaving}
            mode="edit"
          />
        </div>
      </div>
    </div>
  );
}