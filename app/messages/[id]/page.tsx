'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { getConversationById } from '../../../lib/conversations';
import { subscribeToConversation, sendMessage as sendSocketMessage } from '../../../lib/socket';

type Props = {
  params: { id: string };
};

export default function MessageDetailPage({ params }: Props) {
  const conversation = getConversationById(params.id);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!conversation) return;

    // Subscribe to real-time messages
    const unsubscribe = subscribeToConversation(params.id, (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    // Scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    return unsubscribe;
  }, [conversation, params.id]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    sendSocketMessage(params.id, {
      text: input,
      sender: 'current-user',
    });

    setInput('');
    setIsTyping(false);
  };

  if (!conversation) {
    return (
      <div className="ml-32 p-6">
        <h2 className="text-lg font-semibold">Conversation not found</h2>
        <Link href="/messages" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
          Back to messages
        </Link>
      </div>
    );
  }

  return (
    <div className="ml-32 p-6 h-screen flex flex-col max-w-4xl">
      {/* Header */}
      <div className="mb-4 pb-4 border-b border-gray-200/50">
        <Link href="/messages" className="text-sm text-blue-600 hover:underline mb-2 inline-block">
          ← Back to messages
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">{conversation.name}</h1>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3 bg-white/30 backdrop-blur-lg rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0"></div>
          <div className="bg-white/60 rounded-lg p-3 max-w-xs">
            <p className="text-xs text-gray-700">{conversation.lastMessage}</p>
            <p className="text-xs text-gray-500 mt-1">Just now</p>
          </div>
        </div>

        {messages.map((msg, idx) => (
          <div key={idx} className="flex items-start space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex-shrink-0"></div>
            <div className="bg-white/60 rounded-lg p-3 max-w-xs">
              <p className="text-xs text-gray-700">{msg.text}</p>
              <p className="text-xs text-gray-500 mt-1">{msg.timestamp}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <span>Someone is typing</span>
            <span className="animate-bounce">•</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>•</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>•</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-lg rounded-lg p-3 shadow-md border border-white/30">
        <input 
          type="text" 
          placeholder="Type your message..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500 text-sm"
        />
        <button 
          onClick={handleSendMessage}
          className="px-4 py-2 bg-gray-800/90 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
        >
          Send
        </button>
      </div>
    </div>
  );
}
