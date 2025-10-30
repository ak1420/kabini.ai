import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Helper function to ensure posts directory exists
function ensurePostsDirectory() {
  const postsDir = path.join(process.cwd(), 'content', 'posts');
  if (!fs.existsSync(postsDir)) {
    fs.mkdirSync(postsDir, { recursive: true });
  }
  return postsDir;
}

// Helper function to get all posts
function getAllPosts() {
  try {
    const postsDir = ensurePostsDirectory();
    const files = fs.readdirSync(postsDir).filter(file => file.endsWith('.mdx'));
    
    const posts = files.map(file => {
      const filePath = path.join(postsDir, file);
      const content = fs.readFileSync(filePath, 'utf8');
      
      // Parse frontmatter (simple implementation)
      const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
      const frontmatter = {};
      
      if (frontmatterMatch) {
        const frontmatterText = frontmatterMatch[1];
        frontmatterText.split('\n').forEach(line => {
          const [key, ...valueParts] = line.split(':');
          if (key && valueParts.length > 0) {
            let value = valueParts.join(':').trim().replace(/^["']|["']$/g, '');
            
            // Handle arrays in frontmatter
            if (value.startsWith('[') && value.endsWith(']')) {
              value = value.slice(1, -1).split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
            }
            
            frontmatter[key.trim()] = value;
          }
        });
      }
      
      return {
        filename: file,
        frontmatter: {
          slug: file.replace('.mdx', ''),
          ...frontmatter
        }
      };
    });
    
    // Sort posts by date (newest first)
    return posts.sort((a, b) => {
      const dateA = new Date(a.frontmatter.date || '1970-01-01');
      const dateB = new Date(b.frontmatter.date || '1970-01-01');
      return dateB - dateA;
    });
  } catch (error) {
    console.error('Error reading posts:', error);
    return [];
  }
}

export async function GET() {
  try {
    const posts = getAllPosts();
    return NextResponse.json({
      success: true,
      posts,
      message: 'Posts loaded successfully'
    });
  } catch (error) {
    console.error('Admin posts API error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to load posts' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const postData = await request.json();
    const postsDir = ensurePostsDirectory();
    
    // Validate required fields
    if (!postData.slug || !postData.title) {
      return NextResponse.json(
        { success: false, message: 'Slug and title are required' },
        { status: 400 }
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

${postData.content || '# ' + postData.title + '\n\nYour content here...'}
`;
    
    // Write file
    const filename = `${postData.slug}.mdx`;
    const filePath = path.join(postsDir, filename);
    
    // Check if file already exists
    if (fs.existsSync(filePath)) {
      return NextResponse.json(
        { success: false, message: 'A post with this slug already exists' },
        { status: 409 }
      );
    }
    
    fs.writeFileSync(filePath, markdownContent, 'utf8');
    
    return NextResponse.json({
      success: true,
      message: 'Post created successfully',
      slug: postData.slug
    });
    
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create post' },
      { status: 500 }
    );
  }
}