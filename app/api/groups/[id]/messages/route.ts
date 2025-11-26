import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../../auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// GET /api/groups/[id]/messages - Get all messages for a group chat
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const client = await clientPromise;
    const db = client.db();
    
    // Check if user is a member of the group
    const group = await db.collection('groups').findOne({ 
      _id: new ObjectId(id),
      members: session.user.email 
    });

    if (!group) {
      return NextResponse.json({ message: 'Not a member of this group' }, { status: 403 });
    }

    const messages = await db.collection('groupMessages')
      .find({ groupId: id })
      .sort({ createdAt: 1 })
      .limit(100) // Last 100 messages
      .toArray();

    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST /api/groups/[id]/messages - Send a message to group chat
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const { content } = await request.json();
    
    if (!content || content.trim().length === 0) {
      return NextResponse.json({ message: 'Message content is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    
    // Check if user is a member of the group
    const group = await db.collection('groups').findOne({ 
      _id: new ObjectId(id),
      members: session.user.email 
    });

    if (!group) {
      return NextResponse.json({ message: 'You must be a member to send messages' }, { status: 403 });
    }

    const newMessage = {
      groupId: id,
      content,
      senderEmail: session.user.email,
      senderName: session.user.name || session.user.email.split('@')[0],
      createdAt: new Date(),
    };

    const result = await db.collection('groupMessages').insertOne(newMessage);
    const insertedMessage = await db.collection('groupMessages').findOne({ _id: result.insertedId });

    return NextResponse.json(insertedMessage, { status: 201 });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
