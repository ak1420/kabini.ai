"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  EllipsisVerticalIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  ClockIcon,
  CalendarIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { Button } from '../ui/button';

export default function PostCard({ post, viewMode = 'grid', onUpdate }) {
  const [showMenu, setShowMenu] = useState(false);
  const { frontmatter } = post;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (isDraft) => {
    return isDraft
      ? 'bg-yellow-100 text-yellow-800'
      : 'bg-green-100 text-green-800';
  };

  const getStatusText = (isDraft) => {
    return isDraft ? 'Draft' : 'Published';
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {frontmatter.title}
              </h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(frontmatter.draft)}`}>
                {getStatusText(frontmatter.draft)}
              </span>
            </div>
            
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {frontmatter.description}
            </p>
            
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <CalendarIcon className="w-4 h-4 mr-1" />
                {formatDate(frontmatter.date)}
              </div>
              {frontmatter.tags && frontmatter.tags.length > 0 && (
                <div className="flex items-center">
                  <TagIcon className="w-4 h-4 mr-1" />
                  {frontmatter.tags.slice(0, 2).join(', ')}
                  {frontmatter.tags.length > 2 && ` +${frontmatter.tags.length - 2}`}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <Link href={`/blog/${frontmatter.slug}`} target="_blank">
              <Button variant="outline" size="sm">
                <EyeIcon className="w-4 h-4 mr-1" />
                View
              </Button>
            </Link>
            <Link href={`/admin/posts/${frontmatter.slug}/edit`}>
              <Button variant="outline" size="sm">
                <PencilIcon className="w-4 h-4 mr-1" />
                Edit
              </Button>
            </Link>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <EllipsisVerticalIcon className="w-4 h-4" />
              </button>
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                  <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    <TrashIcon className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      {/* Cover Image */}
      {frontmatter.coverImage && (
        <div className="aspect-video relative">
          <Image
            src={frontmatter.coverImage}
            alt={frontmatter.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-3 right-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(frontmatter.draft)}`}>
              {getStatusText(frontmatter.draft)}
            </span>
          </div>
        </div>
      )}
      
      {/* Content */}
      <div className="p-6">
        {!frontmatter.coverImage && (
          <div className="flex justify-between items-start mb-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(frontmatter.draft)}`}>
              {getStatusText(frontmatter.draft)}
            </span>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <EllipsisVerticalIcon className="w-4 h-4" />
              </button>
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                  <Link href={`/admin/posts/${frontmatter.slug}/edit`} className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <PencilIcon className="w-4 h-4 mr-2" />
                    Edit
                  </Link>
                  <Link href={`/blog/${frontmatter.slug}`} target="_blank" className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                    <EyeIcon className="w-4 h-4 mr-2" />
                    View
                  </Link>
                  <hr className="my-1" />
                  <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    <TrashIcon className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {frontmatter.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {frontmatter.description}
        </p>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <CalendarIcon className="w-4 h-4 mr-1" />
            {formatDate(frontmatter.date)}
          </div>
          {frontmatter.tags && frontmatter.tags.length > 0 && (
            <div className="flex items-center">
              <TagIcon className="w-4 h-4 mr-1" />
              <span className="truncate max-w-24">
                {frontmatter.tags[0]}
                {frontmatter.tags.length > 1 && ` +${frontmatter.tags.length - 1}`}
              </span>
            </div>
          )}
        </div>
        
        {frontmatter.coverImage && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <div className="flex space-x-2">
              <Link href={`/blog/${frontmatter.slug}`} target="_blank">
                <Button variant="outline" size="sm">
                  <EyeIcon className="w-4 h-4 mr-1" />
                  View
                </Button>
              </Link>
              <Link href={`/admin/posts/${frontmatter.slug}/edit`}>
                <Button variant="outline" size="sm">
                  <PencilIcon className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </Link>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <EllipsisVerticalIcon className="w-4 h-4" />
              </button>
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                  <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                    <TrashIcon className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}