import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '../../../../lib/mongodb';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

type Params = {
  id: string;
};

export async function GET(request: NextRequest, { params }: { params: Params }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();

    // Get conversation
    const conversation = await db.collection('conversations').findOne({
      _id: params.id,
      participants: session.user.email,
    });

    if (!conversation) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    // Get messages
    const messages = await db
      .collection('messages')
      .find({ conversationId: params.id })
      .sort({ createdAt: 1 })
      .limit(100)
      .toArray();

    return NextResponse.json({ conversation, messages }, { status: 200 });
  } catch (err) {
    console.error('GET /api/messages/[id] error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
