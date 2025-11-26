import Link from 'next/link';
import { getTrendingById } from '../../../lib/trending';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function TrendingDetailPage({ params }: Props) {
  const { id } = await params;
  const item = getTrendingById(id);

  if (!item) {
    return (
      <div className="ml-32 p-6">
        <h2 className="text-lg font-semibold">Item not found</h2>
        <Link href="/discover" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
          Back to discover
        </Link>
      </div>
    );
  }

  return (
    <div className="ml-32 p-6">
      <div className="max-w-4xl">
        <Link href="/discover" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
          ← Back to discover
        </Link>

        <div className={`w-full h-64 rounded-lg bg-gradient-to-br ${item.image} mb-6`}></div>

        <div className="bg-white/60 backdrop-blur-lg rounded-lg p-6 shadow-md border border-white/30">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{item.title}</h1>
          <p className="text-gray-600 text-lg mb-4">by {item.artist}</p>

          <div className="flex items-center space-x-4 mb-6 text-sm">
            <span className="px-3 py-1 bg-gray-100 rounded-full text-gray-700 font-medium">{item.category}</span>
            <span className="flex items-center space-x-1 text-gray-600">
              <span>🔥</span>
              <span>{item.trendingCount} people talking about this</span>
            </span>
          </div>

          <button className="px-6 py-2 bg-gray-800/90 text-white rounded-lg hover:bg-gray-700 transition-colors">
            Save to Playlist
          </button>

          {/* Discussion Section */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Community Discussion</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/30 rounded-lg p-3 border border-white/20">
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-800">User {i}</p>
                      <p className="text-xs text-gray-600 mt-1">This track is absolutely incredible. The production is pristine!</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
