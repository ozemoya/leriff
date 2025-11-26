"use client";

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Group {
  _id: string;
  name: string;
  description: string;
  image?: string;
  memberCount: number;
  members: string[];
  createdBy: string;
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function GroupDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { data: session } = useSession();
  const router = useRouter();
  const [group, setGroup] = useState<Group | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMember, setIsMember] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [newPost, setNewPost] = useState('');
  const [postLoading, setPostLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchGroup = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/groups/${id}`);
        if (res.ok) {
          const data: Group = await res.json();
          setGroup(data);
          if (session?.user?.email) {
            setIsMember(data.members.includes(session.user.email));
            setIsOwner(data.createdBy === session.user.email);
          }
        } else {
          setError('Group not found.');
        }
      } catch (err) {
        setError('Failed to fetch group details.');
      } finally {
        setLoading(false);
      }
    };

    fetchGroup();
  }, [id, session]);

  useEffect(() => {
    if (!id || !isMember) return;

    const fetchPosts = async () => {
      try {
        const res = await fetch(`/api/groups/${id}/posts`);
        if (res.ok) {
          const data = await res.json();
          setPosts(data);
        }
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      }
    };

    fetchPosts();
  }, [id, isMember]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim() || postLoading) return;

    setPostLoading(true);
    try {
      const res = await fetch(`/api/groups/${id}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newPost }),
      });

      if (res.ok) {
        const createdPost = await res.json();
        setPosts([createdPost, ...posts]);
        setNewPost('');
      } else {
        const error = await res.json();
        alert(error.message || 'Failed to create post');
      }
    } catch (err) {
      alert('An error occurred while creating the post');
    } finally {
      setPostLoading(false);
    }
  };

  const handleJoinLeave = async () => {
    if (!session) {
      router.push('/login');
      return;
    }
    const action = isMember ? 'leave' : 'join';
    try {
      const res = await fetch(`/api/groups/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });

      if (res.ok) {
        const updatedGroup = await res.json();
        setGroup(updatedGroup);
        setIsMember(action === 'join');
      } else {
        alert(`Failed to ${action} group.`);
      }
    } catch (err) {
      alert(`An error occurred.`);
    }
  };

  const handleDelete = async () => {
    if (!isOwner) return;
    if (confirm('Are you sure you want to delete this group? This action cannot be undone.')) {
      try {
        const res = await fetch(`/api/groups/${id}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          router.push('/explore');
        } else {
          alert('Failed to delete group.');
        }
      } catch (err) {
        alert('An error occurred while deleting the group.');
      }
    }
  };

  if (loading) {
    return (
      <div className="p-8 max-w-4xl mx-auto animate-pulse">
        <div className="h-48 bg-gray-300/50 rounded-lg mb-6"></div>
        <div className="h-8 bg-gray-300/50 rounded w-1/2 mb-4"></div>
        <div className="h-4 bg-gray-300/50 rounded w-1/4 mb-6"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300/50 rounded"></div>
          <div className="h-4 bg-gray-300/50 rounded"></div>
          <div className="h-4 bg-gray-300/50 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  if (!group) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8">
      <div className="bg-white/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white/40 overflow-hidden">
        <div className="h-48 w-full relative">
          {group.image && group.image.startsWith('/') ? (
            <Image src={group.image} alt={group.name} layout="fill" className="object-cover" />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${group.image || 'from-gray-400 to-gray-600'}`}></div>
          )}
        </div>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{group.name}</h1>
              <p className="text-sm text-gray-600 mt-1">{group.memberCount} members</p>
            </div>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              {session && (
                <button
                  onClick={handleJoinLeave}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors shadow-md ${
                    isMember
                      ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                      : 'bg-gray-800 text-white hover:bg-gray-700'
                  }`}
                >
                  {isMember ? 'Joined' : 'Join'}
                </button>
              )}
              {isOwner && (
                <>
                  <button onClick={() => router.push(`/groups/${id}/edit`)} className="p-2 rounded-full hover:bg-gray-200/50 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" />
                    </svg>
                  </button>
                  <button onClick={handleDelete} className="p-2 rounded-full hover:bg-red-100 transition">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                  </button>
                </>
              )}
            </div>
          </div>
          <p className="text-gray-700">{group.description}</p>
        </div>
      </div>

      {/* Placeholder for group content/posts */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Posts</h2>
        
        {isMember && (
          <div className="bg-white/70 backdrop-blur-xl rounded-xl p-6 shadow-lg border border-white/40 mb-4">
            <form onSubmit={handleCreatePost} className="space-y-3">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share something with the group..."
                className="w-full bg-white/80 backdrop-blur-lg rounded-lg px-4 py-3 shadow-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-500 transition min-h-[100px] resize-none"
                maxLength={500}
              />
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{newPost.length}/500</span>
                <button
                  type="submit"
                  disabled={postLoading || !newPost.trim()}
                  className="px-6 py-2 bg-gray-800 text-white rounded-full text-sm font-semibold hover:bg-gray-700 transition-colors shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {postLoading ? 'Posting...' : 'Post'}
                </button>
              </div>
            </form>
          </div>
        )}
        
        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="bg-white/60 backdrop-blur-xl rounded-xl p-6 shadow-lg border border-white/40 text-center">
              <p className="text-gray-600">
                {isMember 
                  ? 'No posts yet. Be the first to share something!' 
                  : 'No posts yet in this group.'}
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post._id} className="bg-white/70 backdrop-blur-xl rounded-xl p-6 shadow-lg border border-white/40">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-gray-800">{post.authorName}</h3>
                      <span className="text-xs text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-gray-700 whitespace-pre-wrap">{post.content}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
