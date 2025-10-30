import { getPostBySlug } from '../../../../libs/posts';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    const post = getPostBySlug(params.slug);
    return NextResponse.json({ post });
  } catch (error) {
    console.error('Error fetching post:', error);
    return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  }
}