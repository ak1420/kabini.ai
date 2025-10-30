import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Helper function to get posts directory
function getPostsDirectory() {
  return path.join(process.cwd(), 'content', 'posts');
}

// Helper function to parse frontmatter
function parseFrontmatter(content) {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!frontmatterMatch) {
    return { frontmatter: {}, content: content };
  }
  
  const frontmatterText = frontmatterMatch[1];
  const bodyContent = frontmatterMatch[2];
  const frontmatter = {};
  
  frontmatterText.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      let value = valueParts.join(':').trim();
      
      // Handle arrays
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value.slice(1, -1).split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
      } else {
        // Remove quotes
        value = value.replace(/^["']|["']$/g, '');
      }
      
      frontmatter[key.trim()] = value;
    }
  });
  
  return { frontmatter, content: bodyContent };
}

export async function GET(request, { params }) {
  try {
    const { slug } = params;
    const postsDir = getPostsDirectory();
    const filePath = path.join(postsDir, `${slug}.mdx`);
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { success: false, message: 'Post not found' },
        { status: 404 }
      );
    }
    
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { frontmatter, content } = parseFrontmatter(fileContent);
    
    return NextResponse.json({
      success: true,
      post: {
        slug,
        content,
        ...frontmatter
      }
    });
  } catch (error) {
    console.error('Admin post API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load post' },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { slug } = params;
    const postData = await request.json();
    const postsDir = getPostsDirectory();
    const filePath = path.join(postsDir, `${slug}.mdx`);
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { success: false, message: 'Post not found' },
        { status: 404 }
      );
    }
    
    // Create frontmatter
    const frontmatter = {
      title: postData.title,
      description: postData.description || '',
      date: postData.date || new Date().toISOString().split('T')[0],
      coverImage: postData.coverImage || '',
      author: postData.author || '',
      draft: postData.draft || false,
      tags: postData.tags ? postData.tags.split(',').map(tag => tag.trim()) : [],
      seoTitle: postData.seoTitle || '',
      seoDescription: postData.seoDescription || '',
      keywords: postData.keywords ? postData.keywords.split(',').map(kw => kw.trim()) : [],
      socialImage: postData.socialImage || '',
      twitterCard: postData.twitterCard || 'summary_large_image',
      canonicalUrl: postData.canonicalUrl || ''
    };
    
    // Create markdown content
    const frontmatterText = Object.entries(frontmatter)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${key}: [${value.map(v => `"${v}"`).join(', ')}]`;
        }
        return `${key}: "${value}"`;
      })
      .join('\n');
    
    const markdownContent = `---
${frontmatterText}
---

${postData.content || ''}
`;
    
    fs.writeFileSync(filePath, markdownContent, 'utf8');
    
    return NextResponse.json({
      success: true,
      message: 'Post updated successfully'
    });
    
  } catch (error) {
    console.error('Error updating post:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update post' },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { slug } = params;
    const postsDir = getPostsDirectory();
    const filePath = path.join(postsDir, `${slug}.mdx`);
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { success: false, message: 'Post not found' },
        { status: 404 }
      );
    }
    
    fs.unlinkSync(filePath);
    
    return NextResponse.json({
      success: true,
      message: 'Post deleted successfully'
    });
    
  } catch (error) {
    console.error('Error deleting post:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete post' },
      { status: 500 }
    );
  }
}