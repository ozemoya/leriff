export type Conversation = {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unread?: number;
};

const sampleConversations: Conversation[] = [
  {
    id: '1',
    name: 'Cameron',
    lastMessage: 'Dark Red is such a vibe... let\'s collab soon!',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    unread: 2,
  },
  {
    id: '2',
    name: 'Ellen',
    lastMessage: 'Have you heard the new drop yet?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    unread: 0,
  },
  {
    id: '3',
    name: 'Samantha',
    lastMessage: 'Bad Habit is on repeat for me',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    unread: 0,
  },
  {
    id: '4',
    name: 'Alex',
    lastMessage: 'Check out this track I found!',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    unread: 0,
  },
];

export function getConversations() {
  return sampleConversations;
}

export function getConversationById(id: string) {
  return sampleConversations.find((c) => c.id === id) || null;
}
