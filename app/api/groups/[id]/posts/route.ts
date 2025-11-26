import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// GET /api/groups/[id]/posts - Get all posts for a group
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  try {
    const client = await clientPromise;
    const db = client.db();
    
    const posts = await db.collection('posts')
      .find({ groupId: id })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST /api/groups/[id]/posts - Create a new post
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const { content } = await request.json();
    
    if (!content || content.trim().length === 0) {
      return NextResponse.json({ message: 'Content is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    
    // Check if user is a member of the group
    const group = await db.collection('groups').findOne({ 
      _id: new ObjectId(id),
      members: session.user.email 
    });

    if (!group) {
      return NextResponse.json({ message: 'You must be a member to post' }, { status: 403 });
    }

    const newPost = {
      groupId: id,
      content,
      authorEmail: session.user.email,
      authorName: session.user.name || session.user.email,
      createdAt: new Date(),
    };

    const result = await db.collection('posts').insertOne(newPost);
    const insertedPost = await db.collection('posts').findOne({ _id: result.insertedId });

    return NextResponse.json(insertedPost, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
