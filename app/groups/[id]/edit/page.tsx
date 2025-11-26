"use client";

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

interface Group {
  _id: string;
  name: string;
  description: string;
  image?: string;
  createdBy: string;
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditGroupPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const [group, setGroup] = useState<Group | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const res = await fetch(`/api/groups/${id}`);
        if (!res.ok) throw new Error('Group not found or you do not have permission to edit it.');
        const data: Group = await res.json();
        
        if (session?.user?.email !== data.createdBy) {
            setError("You are not authorized to edit this group.");
            // Redirect after a delay
            setTimeout(() => router.push(`/groups/${id}`), 3000);
            return;
        }

        setGroup(data);
        setName(data.name);
        setDescription(data.description);
        setCurrentImageUrl(data.image);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (status === 'authenticated') {
      fetchGroup();
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [id, session, status, router]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size cannot exceed 5MB.');
        return;
      }
      if (!file.type.startsWith('image/')) {
        setError('Only image files are allowed.');
        return;
      }
      setImage(file);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !description.trim()) {
      setError('Name and description are required.');
      return;
    }

    setSubmitting(true);

    try {
      let imageUrl = currentImageUrl;
      if (image) {
        const formData = new FormData();
        formData.append('file', image);
        const uploadRes = await fetch('/api/groups/upload', {
          method: 'POST',
          body: formData,
        });

        if (!uploadRes.ok) throw new Error('Failed to upload new image.');
        const uploadData = await uploadRes.json();
        imageUrl = uploadData.url;
      }

      const groupRes = await fetch(`/api/groups/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, image: imageUrl }),
      });

      if (!groupRes.ok) {
        const errorData = await groupRes.json();
        throw new Error(errorData.message || 'Failed to update group.');
      }

      router.push(`/groups/${id}`);
      router.refresh(); // Refresh the page to show updated data

    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || status === 'loading') {
    return <p className="text-center p-8">Loading editor...</p>;
  }

  if (error) {
      return <p className="text-center p-8 text-red-500">{error}</p>
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Edit Community</h1>
      <form onSubmit={handleSubmit} className="bg-white/70 backdrop-blur-xl rounded-xl p-6 shadow-2xl border border-white/40 space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
            Community Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white/80 backdrop-blur-lg rounded-lg px-4 py-2 shadow-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
            required
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full bg-white/80 backdrop-blur-lg rounded-lg px-4 py-2 shadow-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
            required
          />
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-semibold text-gray-700 mb-1">
            Community Avatar
          </label>
          {currentImageUrl && (
            <div className="mb-2">
                <p className="text-xs text-gray-600 mb-1">Current image:</p>
                <img src={currentImageUrl} alt="Current avatar" className="w-24 h-24 rounded-lg object-cover" />
            </div>
          )}
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
          />
           {image && <p className="text-xs text-gray-600 mt-2">New image selected: {image.name}</p>}
        </div>
        
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full text-sm font-semibold hover:bg-gray-300 transition-colors shadow-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 bg-gray-800 text-white rounded-full text-sm font-semibold hover:bg-gray-700 transition-colors shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {submitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
