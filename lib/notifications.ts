export type Notification = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read?: boolean;
};

const sampleNotifications: Notification[] = [
  {
    id: '1',
    title: 'Welcome to Leriff!',
    body: 'Thanks for joining — explore groups and start connecting with people who share your taste in music.',
    createdAt: new Date().toISOString(),
    read: false,
  },
  {
    id: '2',
    title: 'New message from Cameron',
    body: "Cameron replied to your message: \"That riff slaps — let's collab soon!\"",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    read: false,
  },
  {
    id: '3',
    title: 'Group invite: Frank Ocean fans',
    body: 'You were invited to join the "Frank Ocean" community. Click to view the community and join the discussion.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true,
  },
];

export function getNotifications() {
  // In a real app this would query your DB. For now we return sample data.
  return sampleNotifications;
}

export function getNotificationById(id: string) {
  return sampleNotifications.find((n) => n.id === id) || null;
}
