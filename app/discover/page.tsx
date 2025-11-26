'use client';

import { getTrending } from '../../lib/trending';
import { useRouter } from 'next/navigation';

export default function DiscoverPage() {
  const router = useRouter();
  const trending = getTrending();

  return (
    <div className="ml-32 p-6">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Discover</h1>
        <p className="text-sm text-gray-600 mb-6">What's trending in the Leriff community right now.</p>

        {/* Trending Section */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Trending Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trending.map((item) => (
              <div 
                key={item.id}
                className="bg-white/60 backdrop-blur-lg rounded-lg p-4 shadow-md border border-white/30 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => router.push(`/discover/${item.id}`)}
              >
                <div className={`w-full h-32 rounded-lg bg-gradient-to-br ${item.image} mb-3`}></div>
                <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
                <p className="text-xs text-gray-600 mt-1">{item.artist}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">{item.category}</span>
                  <span className="text-xs text-gray-500">🔥 {item.trendingCount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
