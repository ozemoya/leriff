export type TrendingItem = {
  id: string;
  title: string;
  artist: string;
  category: string;
  trendingCount: number;
  image?: string;
};

const sampleTrending: TrendingItem[] = [
  {
    id: '1',
    title: 'Ctrl',
    artist: 'SZA',
    category: 'Album',
    trendingCount: 1204,
    image: 'from-pink-400 to-purple-500',
  },
  {
    id: '2',
    title: 'Channel Orange',
    artist: 'Frank Ocean',
    category: 'Album',
    trendingCount: 892,
    image: 'from-orange-400 to-red-500',
  },
  {
    id: '3',
    title: 'Apollo: Atmospheres and Soundtracks',
    artist: 'Steve Lacy',
    category: 'Album',
    trendingCount: 567,
    image: 'from-blue-400 to-cyan-500',
  },
  {
    id: '4',
    title: 'The New Abnormal',
    artist: 'The Strokes',
    category: 'Album',
    trendingCount: 734,
    image: 'from-yellow-400 to-orange-500',
  },
  {
    id: '5',
    title: 'Ivory',
    artist: 'FKA twigs',
    category: 'Song',
    trendingCount: 445,
    image: 'from-red-400 to-pink-500',
  },
  {
    id: '6',
    title: 'Pink + White',
    artist: 'Frank Ocean',
    category: 'Song',
    trendingCount: 612,
    image: 'from-purple-400 to-pink-500',
  },
];

export function getTrending() {
  return sampleTrending;
}

export function getTrendingById(id: string) {
  return sampleTrending.find((t) => t.id === id) || null;
}
