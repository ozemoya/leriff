'use client';

import { getConversations } from '../../lib/conversations';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function MessagesPage() {
  const router = useRouter();
  const conversations = getConversations();

  return (
    <div className="ml-32 p-6">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Messages</h1>
        <p className="text-sm text-gray-600 mb-6">Connect with your music community.</p>

        <div className="space-y-2">
          {conversations.map((conv) => (
            <div 
              key={conv.id}
              className="bg-white/60 backdrop-blur-lg rounded-lg p-4 border border-white/30 hover:bg-white/80 transition-all cursor-pointer flex items-center justify-between"
              onClick={() => router.push(`/messages/${conv.id}`)}
            >
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{conv.name}</h3>
                <p className="text-xs text-gray-600 mt-1 line-clamp-1">{conv.lastMessage}</p>
              </div>
              <div className="text-right ml-4">
                <p className="text-xs text-gray-500">{new Date(conv.timestamp).toLocaleDateString()}</p>
                {conv.unread ? (
                  <span className="inline-block mt-1 px-2 py-1 bg-blue-500 text-white text-xs rounded-full">
                    {conv.unread}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
