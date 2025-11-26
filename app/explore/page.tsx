"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession } from 'next-auth/react';

// Define the type for a group
interface Group {
  _id: string;
  name: string;
  description: string;
  memberCount: number;
  image?: string;
}

export default function ExplorePage() {
  const { data: session } = useSession();
  const [groups, setGroups] = useState<Group[]>([]);
  const [filteredGroups, setFilteredGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchGroups = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/groups');
        if (res.ok) {
          const data: Group[] = await res.json();
          setGroups(data);
          setFilteredGroups(data);
        } else {
          console.error("Failed to fetch groups");
        }
      } catch (error) {
        console.error("Error fetching groups:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGroups();
  }, []);

  useEffect(() => {
    const results = groups.filter(group =>
      group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredGroups(results);
  }, [searchTerm, groups]);

  const handleJoin = async (groupId: string) => {
    if (!session) {
      alert("Please sign in to join a group.");
      return;
    }
    try {
      const res = await fetch(`/api/groups/${groupId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'join' }),
      });

      if (res.ok) {
        alert('Successfully joined the group!');
        // You might want to update the UI to reflect this, e.g., change "Join" to "Joined"
      } else {
        const errorData = await res.json();
        alert(`Failed to join group: ${errorData.message}`);
      }
    } catch (error) {
      console.error('Error joining group:', error);
      alert('An error occurred while trying to join the group.');
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-0">Explore Communities</h1>
        <Link href="/groups/create">
          <span className="px-4 py-2 bg-gray-800 text-white rounded-full text-sm font-semibold hover:bg-gray-700 transition-colors shadow-lg">
            Create Group
          </span>
        </Link>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search for communities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-lg px-4 py-2 shadow-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-lg border border-white/40 animate-pulse">
              <div className="w-full h-32 bg-gray-300/50 rounded-lg mb-3"></div>
              <div className="h-6 bg-gray-300/50 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-300/50 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredGroups.map(group => (
            <div key={group._id} className="bg-white/60 backdrop-blur-xl rounded-xl shadow-lg border border-white/40 flex flex-col transition-all hover:shadow-2xl hover:-translate-y-1">
              <Link href={`/groups/${group._id}`} className="block">
                <div className="w-full h-32 rounded-t-lg overflow-hidden">
                  {group.image && group.image.startsWith('/') ? (
                    <Image src={group.image} alt={group.name} width={300} height={128} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${group.image || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="p-4 flex-grow">
                  <h3 className="font-bold text-gray-800 truncate">{group.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">{group.memberCount} members</p>
                  <p className="text-sm text-gray-700 mt-2 h-10 overflow-hidden text-ellipsis">{group.description}</p>
                </div>
              </Link>
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleJoin(group._id)}
                  className="w-full px-4 py-2 bg-gray-800/90 text-white rounded-full text-xs font-semibold hover:bg-gray-700 transition-colors shadow-md"
                >
                  Join
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
       { !loading && filteredGroups.length === 0 && (
          <div className="text-center col-span-full py-10">
            <p className="text-gray-600">No communities found for &quot;{searchTerm}&quot;.</p>
            <p className="text-sm text-gray-500 mt-2">Why not be the first to create it?</p>
          </div>
        )}
    </div>
  );
}
