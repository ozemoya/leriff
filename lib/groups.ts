export type Group = {
  id: string;
  name: string;
  description: string;
  members: number;
  image?: string;
  joined?: boolean;
};

const sampleGroups: Group[] = [
  {
    id: '1',
    name: 'SZA Fans',
    description: 'A community dedicated to the music and artistry of SZA.',
    members: 342,
    image: 'from-pink-400 to-purple-500',
  },
  {
    id: '2',
    name: 'Frank Ocean',
    description: 'Exploring Frank Ocean\'s discography and artistic evolution.',
    members: 521,
    image: 'from-orange-400 to-red-500',
  },
  {
    id: '3',
    name: 'Steve Lacy Community',
    description: 'Discussing Steve Lacy\'s innovative sound and production techniques.',
    members: 215,
    image: 'from-blue-400 to-cyan-500',
  },
  {
    id: '4',
    name: 'Indie Guitar Lovers',
    description: 'For fans of indie rock and alternative guitar music.',
    members: 689,
    image: 'from-green-400 to-blue-500',
  },
  {
    id: '5',
    name: 'R&B Appreciation',
    description: 'Modern and classic R&B discussions.',
    members: 445,
    image: 'from-purple-400 to-pink-500',
  },
];

export function getGroups() {
  return sampleGroups;
}

export function getGroupById(id: string) {
  return sampleGroups.find((g) => g.id === id) || null;
}
