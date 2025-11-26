import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '../../../lib/mongodb';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';
import { rateLimit } from '../../../lib/rate-limit';

export async function GET(request: NextRequest) {
  const { limited, response } = rateLimit(request, 30);
  if (limited) return response;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();
    const conversations = await db
      .collection('conversations')
      .find({
        participants: session.user.email,
      })
      .sort({ lastMessageAt: -1 })
      .limit(50)
      .toArray();

    return NextResponse.json(conversations, { status: 200 });
  } catch (err) {
    console.error('GET /api/messages error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const { limited, response } = rateLimit(request, 10, 60000);
  if (limited) return response;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { conversationId, text } = body;

    if (!conversationId || !text) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    // Add message to conversation
    const result = await db.collection('messages').insertOne({
      conversationId,
      sender: session.user.email,
      text,
      createdAt: new Date(),
    });

    // Update conversation's lastMessage and lastMessageAt
    await db.collection('conversations').updateOne(
      { _id: conversationId },
      {
        $set: {
          lastMessage: text,
          lastMessageAt: new Date(),
        },
      }
    );

    return NextResponse.json({ id: result.insertedId }, { status: 201 });
  } catch (err) {
    console.error('POST /api/messages error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
