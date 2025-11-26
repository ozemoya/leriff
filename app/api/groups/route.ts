import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '../../../lib/mongodb';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../auth/[...nextauth]/route';
import { rateLimit } from '../../../lib/rate-limit';

export async function GET(request: NextRequest) {
  const { limited, response } = rateLimit(request, 30);
  if (limited) return response;

  try {
    const client = await clientPromise;
    const db = client.db();
    const groups = await db
      .collection('groups')
      .find({})
      .limit(50)
      .toArray();

    return NextResponse.json(groups, { status: 200 });
  } catch (err) {
    console.error('GET /api/groups error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const { limited, response } = rateLimit(request, 5, 60000);
  if (limited) return response;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, description, image } = body;

    if (!name || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();
    const result = await db.collection('groups').insertOne({
      name,
      description,
      image: image || 'from-blue-400 to-purple-500',
      createdBy: session.user.email,
      members: [session.user.email],
      memberCount: 1,
      createdAt: new Date(),
    });

    const newGroup = await db.collection('groups').findOne({ _id: result.insertedId });
    return NextResponse.json(newGroup, { status: 201 });
  } catch (err) {
    console.error('POST /api/groups error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
