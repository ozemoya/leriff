"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function CreateGroupPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

    if (!name.trim()) {
      setError('Group name is required.');
      return;
    }
    if (name.length > 50) {
      setError('Group name must be 50 characters or less.');
      return;
    }
    if (!description.trim()) {
      setError('Description is required.');
      return;
    }
    if (description.length > 200) {
      setError('Description must be 200 characters or less.');
      return;
    }

    if (status !== 'authenticated') {
      setError('You must be logged in to create a group.');
      return;
    }

    setSubmitting(true);

    try {
      let imageUrl = '';
      if (image) {
        const formData = new FormData();
        formData.append('file', image);
        const uploadRes = await fetch('/api/groups/upload', {
          method: 'POST',
          body: formData,
        });

        if (!uploadRes.ok) {
          throw new Error('Failed to upload image.');
        }
        const uploadData = await uploadRes.json();
        imageUrl = uploadData.url;
      }

      const groupRes = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, image: imageUrl }),
      });

      if (!groupRes.ok) {
        const errorData = await groupRes.json();
        throw new Error(errorData.message || 'Failed to create group.');
      }

      const newGroup = await groupRes.json();
      router.push(`/groups/${newGroup._id}`);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  if (status !== 'authenticated') {
    router.push('/login');
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Create a New Community</h1>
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
            Community Avatar (Optional)
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
          />
           {image && <p className="text-xs text-gray-600 mt-2">Selected: {image.name}</p>}
        </div>
        
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 bg-gray-800 text-white rounded-full text-sm font-semibold hover:bg-gray-700 transition-colors shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {submitting ? 'Creating...' : 'Create Community'}
          </button>
        </div>
      </form>
    </div>
  );
}
