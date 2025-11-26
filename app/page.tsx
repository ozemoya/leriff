"use client";

import Image from "next/image";
import Navbar from "./components/Navbar";
import AuthGate from "./components/AuthGate";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

// Define types for our data
interface Group {
  _id: string;
  name: string;
  description: string;
  image?: string;
  memberCount: number;
  members?: string[];
}

interface RecommendedCommunity {
  _id: string;
  name: string;
  image?: string;
}

interface Message {
  _id: string;
  content: string;
  senderName: string;
  senderEmail: string;
  createdAt: string;
}

export default function Home() {
  const { data: session } = useSession();
  const [groups, setGroups] = useState<Group[]>([]);
  const [allGroups, setAllGroups] = useState<Group[]>([]);
  const [recommended, setRecommended] = useState<RecommendedCommunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [groupsRes, recommendedRes] = await Promise.all([
          fetch('/api/groups'),
          fetch('/api/groups?recommended=true&limit=4') // A new endpoint parameter for recommended
        ]);

        if (groupsRes.ok) {
          const groupsData = await groupsRes.json();
          setGroups(groupsData.slice(0, 2)); // Take top 2 for the main groups section
          setAllGroups(groupsData); // Store all groups
          
          // Find first group user is a member of for chat
          if (session?.user?.email) {
            const userEmail = session.user.email;
            const joinedGroup = groupsData.find((g: Group) => g.members?.includes(userEmail));
            if (joinedGroup) {
              setSelectedGroup(joinedGroup);
            }
          }
        }

        if (recommendedRes.ok) {
          const recommendedData = await recommendedRes.json();
          setRecommended(recommendedData);
        }

      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [session]);

  useEffect(() => {
    if (!selectedGroup || !session) return;

    const fetchMessages = async () => {
      try {
        const res = await fetch(`/api/groups/${selectedGroup._id}/messages`);
        if (res.ok) {
          const data = await res.json();
          setMessages(data);
        }
      } catch (error) {
        console.error('Failed to fetch messages:', error);
      }
    };

    fetchMessages();
    // Poll for new messages every 3 seconds
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [selectedGroup, session]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || sendingMessage || !selectedGroup) return;

    setSendingMessage(true);
    try {
      const res = await fetch(`/api/groups/${selectedGroup._id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newMessage }),
      });

      if (res.ok) {
        const sentMessage = await res.json();
        setMessages([...messages, sentMessage]);
        setNewMessage('');
      } else {
        const error = await res.json();
        alert(error.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSendingMessage(false);
    }
  };

  const handleJoin = async (groupId: string) => {
    if (!session) {
      // Or redirect to login
      alert("You must be logged in to join a group.");
      return;
    }
    try {
      const res = await fetch(`/api/groups/${groupId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'join' }),
      });

      if (res.ok) {
        alert("Successfully joined group!");
        // Optionally, update UI state to reflect the change
      } else {
        const error = await res.json();
        alert(`Failed to join group: ${error.message}`);
      }
    } catch (error) {
      console.error("Error joining group:", error);
      alert("An error occurred while trying to join the group.");
    }
  };

  return (
    <AuthGate>
      <div className="flex min-h-screen" style={{background: 'linear-gradient(135deg, #f5f1eb 0%, #ede7dd 25%, #e8ddd0 50%, #ddd0c0 75%, #d4c4b0 100%)'}}>
        <Navbar />
        
        {/* Main Content */}
        <div className="ml-32 flex-1 p-4">
        {/* Search Bar */}
        <div className="mb-4">
          <div className="bg-white/70 backdrop-blur-lg rounded-lg px-4 py-2 shadow-lg border border-white/30 max-w-md drop-shadow-lg">
            <div className="flex items-center space-x-3">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder="Search for your music home" 
                className="bg-transparent flex-1 outline-none text-gray-700 placeholder-gray-500 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Groups Section */}
          <div className="lg:col-span-1 space-y-4">
            {/* Featured Groups */}
            <div className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/40 drop-shadow-xl">
              <h2 className="text-lg font-bold text-gray-800 mb-3 border-b border-gray-200/60 pb-2">Featured Groups</h2>
              
              {loading ? <p className="text-gray-500 text-sm">Loading groups...</p> : (
                <div className="space-y-3">
                  {groups.map(group => (
                    <div key={group._id} className="flex items-center space-x-3 p-2 rounded-lg bg-white/30 backdrop-blur-md shadow-lg hover:bg-white/50 transition-all hover:shadow-xl cursor-pointer">
                      <div className="w-10 h-10 rounded-full overflow-hidden shadow-lg">
                        {group.image && group.image.startsWith('/') ? (
                          <Image src={group.image} alt={group.name} width={40} height={40} className="object-cover w-full h-full" />
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${group.image || 'from-pink-400 to-purple-500'}`}></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm">{group.name}</h3>
                        <p className="text-xs text-gray-600">{group.memberCount} members</p>
                      </div>
                      <button 
                        onClick={() => handleJoin(group._id)}
                        className="px-3 py-1 bg-gray-800/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl"
                      >
                        join
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recommended Communities */}
            <div className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/40 drop-shadow-xl">
              <h3 className="font-semibold text-gray-800 mb-3 border-b border-gray-200/60 pb-2 text-sm">Recommended</h3>
              
              {loading ? <p className="text-gray-500 text-sm">Loading...</p> : (
                <div className="space-y-2">
                  {recommended.map(rec => (
                    <div key={rec._id} className="flex items-center space-x-3 p-2 rounded-lg bg-white/20 backdrop-blur-md shadow-md hover:bg-white/40 transition-all hover:shadow-lg cursor-pointer">
                      <div className="w-8 h-8 rounded-full overflow-hidden shadow-md">
                        {rec.image && rec.image.startsWith('/') ? (
                          <Image src={rec.image} alt={rec.name} width={32} height={32} className="object-cover w-full h-full" />
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${rec.image || 'from-green-400 to-blue-500'}`}></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-800 text-sm">{rec.name}</h4>
                      </div>
                      <button 
                        onClick={() => handleJoin(rec._id)}
                        className="px-2 py-1 bg-gray-700/90 backdrop-blur-sm text-white rounded-full text-xs hover:bg-gray-600 transition-colors shadow-md hover:shadow-lg"
                      >
                        join
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/40 drop-shadow-xl">
              <h3 className="font-semibold text-gray-800 mb-3 border-b border-gray-200/60 pb-2 text-sm">Community Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Total Groups</span>
                  <span className="text-sm font-bold text-gray-800">{allGroups.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Your Groups</span>
                  <span className="text-sm font-bold text-gray-800">
                    {allGroups.filter(g => g.members?.includes(session?.user?.email || '')).length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">Total Members</span>
                  <span className="text-sm font-bold text-gray-800">
                    {allGroups.reduce((sum, g) => sum + g.memberCount, 0)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column - Activity Feed */}
          <div className="lg:col-span-1 space-y-4">
            {/* Activity Feed */}
            <div className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/40 drop-shadow-xl">
              <h2 className="text-lg font-bold text-gray-800 mb-3 border-b border-gray-200/60 pb-2">Recent Activity</h2>
              <div className="space-y-3">
                {allGroups.slice(0, 5).map((group, idx) => (
                  <div key={group._id} className="p-3 rounded-lg bg-white/30 backdrop-blur-md shadow-md hover:bg-white/50 transition-all">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden shadow-md flex-shrink-0">
                        {group.image && group.image.startsWith('/') ? (
                          <Image src={group.image} alt={group.name} width={32} height={32} className="object-cover w-full h-full" />
                        ) : (
                          <div className={`w-full h-full bg-gradient-to-br ${group.image || 'from-orange-400 to-pink-500'}`}></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-800">
                          <span className="font-semibold">{group.name}</span> has {group.memberCount} members
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{group.description.substring(0, 60)}...</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white/60 backdrop-blur-xl rounded-xl p-4 shadow-2xl border border-white/40 drop-shadow-xl">
              <h3 className="font-semibold text-gray-800 mb-3 border-b border-gray-200/60 pb-2 text-sm">Trending Topics</h3>
              <div className="space-y-2">
                {['Rock Music', 'Jazz Enthusiasts', 'Classical Music', 'Hip Hop Culture', 'Indie Vibes'].map((topic, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white/20 backdrop-blur-md shadow-sm hover:bg-white/40 transition-all cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-gray-500">#{idx + 1}</span>
                      <span className="text-sm text-gray-800">{topic}</span>
                    </div>
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Chat Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/60 backdrop-blur-xl rounded-xl shadow-2xl border border-white/40 flex flex-col drop-shadow-xl h-[600px]">
            {/* Chat Header */}
            <div className="p-3 border-b border-gray-200/50 bg-white/20 backdrop-blur-lg rounded-t-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-800">
                  {selectedGroup ? selectedGroup.name : 'Join a group to chat'}
                </h2>
                <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-white/30 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[400px]">
              {!selectedGroup ? (
                <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                  <p>Join a group to start chatting</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((message) => {
                  const isOwnMessage = session?.user?.email === message.senderEmail;
                  return isOwnMessage ? (
                    // Own message (right side, blue)
                    <div key={message._id} className="flex items-start space-x-2 justify-end">
                      <div className="flex-1 flex flex-col items-end">
                        <p className="text-xs text-gray-600 mb-1">You</p>
                        <div className="max-w-[70%] bg-blue-500 rounded-lg px-4 py-2 shadow-md">
                          <p className="text-white text-xs leading-relaxed break-words">{message.content}</p>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                        <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500"></div>
                      </div>
                    </div>
                  ) : (
                    // Other's message (left side, light)
                    <div key={message._id} className="flex items-start space-x-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-600 mb-1">{message.senderName}</p>
                        <div className="max-w-[70%] bg-gray-100 rounded-lg px-4 py-2 shadow-md">
                          <p className="text-gray-800 text-xs leading-relaxed break-words">{message.content}</p>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Message Input */}
            <div className="p-3 border-t border-gray-200/50 bg-white/20 backdrop-blur-lg rounded-b-xl">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-2 bg-white/60 backdrop-blur-xl rounded-lg px-3 py-2 shadow-lg border border-white/40">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
                <input 
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  disabled={!selectedGroup || sendingMessage}
                  placeholder={selectedGroup ? "Type your message here..." : "Join a group first"}
                  className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500 text-xs disabled:text-gray-400"
                />
                <button
                  type="submit"
                  disabled={!selectedGroup || !newMessage.trim() || sendingMessage}
                  className="text-gray-600 hover:text-gray-800 p-1 rounded-lg hover:bg-white/30 transition-all shadow-sm disabled:text-gray-300 disabled:hover:bg-transparent"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </AuthGate>
  );
}
