import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// GET /api/groups/[id] - Get a single group's details
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  try {
    const client = await clientPromise;
    const db = client.db();
    const group = await db.collection('groups').findOne({ _id: new ObjectId(id) });

    if (!group) {
      return NextResponse.json({ message: 'Group not found' }, { status: 404 });
    }

    return NextResponse.json(group);
  } catch (error) {
    console.error('Error fetching group:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// POST /api/groups/[id] - Join or leave a group
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const { action } = await request.json();
    const client = await clientPromise;
    const db = client.db();
    const groupsCollection = db.collection('groups');
    const groupId = new ObjectId(id);
    const userEmail = session.user.email;

    let update;
    if (action === 'join') {
      update = {
        $addToSet: { members: userEmail },
        $inc: { memberCount: 1 },
      };
    } else if (action === 'leave') {
      update = {
        $pull: { members: userEmail as any },
        $inc: { memberCount: -1 },
      };
    } else {
      return NextResponse.json({ message: 'Invalid action' }, { status: 400 });
    }

    const result = await groupsCollection.updateOne({ _id: groupId }, update);

    if (result.modifiedCount === 0 && action === 'join') {
        // If no document was modified, it might be because the user is already a member.
        // We'll just refetch the group and return it.
    } else if (result.modifiedCount === 0) {
        return NextResponse.json({ message: `Could not ${action} group.` }, { status: 400 });
    }

    const updatedGroup = await groupsCollection.findOne({ _id: groupId });
    return NextResponse.json(updatedGroup);

  } catch (error) {
    console.error(`Error ${status} group:`, error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

// DELETE /api/groups/[id] - Delete a group
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
  
    const { id } = await params;
  
    try {
      const client = await clientPromise;
      const db = client.db();
      const groupId = new ObjectId(id);
  
      const group = await db.collection('groups').findOne({ _id: groupId });
  
      if (!group) {
        return NextResponse.json({ message: 'Group not found' }, { status: 404 });
      }
  
      if (group.createdBy !== session.user.email) {
        return NextResponse.json({ message: 'Forbidden: You are not the owner of this group' }, { status: 403 });
      }
  
      await db.collection('groups').deleteOne({ _id: groupId });
  
      return NextResponse.json({ message: 'Group deleted successfully' }, { status: 200 });
  
    } catch (error) {
      console.error('Error deleting group:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  }
  
  // PUT /api/groups/[id] - Update a group
  export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
  
    const { id } = await params;
  
    try {
      const client = await clientPromise;
      const db = client.db();
      const groupId = new ObjectId(id);
      const { name, description, image } = await request.json();
  
      const group = await db.collection('groups').findOne({ _id: groupId });
  
      if (!group) {
        return NextResponse.json({ message: 'Group not found' }, { status: 404 });
      }
  
      if (group.createdBy !== session.user.email) {
        return NextResponse.json({ message: 'Forbidden: You are not the owner of this group' }, { status: 403 });
      }
  
      const updateDoc = {
        $set: {
          name,
          description,
          ...(image && { image }), // Only include image if it's provided
        },
      };
  
      await db.collection('groups').updateOne({ _id: groupId }, updateDoc);
  
      const updatedGroup = await db.collection('groups').findOne({ _id: groupId });
      return NextResponse.json(updatedGroup, { status: 200 });
  
    } catch (error) {
      console.error('Error updating group:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  }
