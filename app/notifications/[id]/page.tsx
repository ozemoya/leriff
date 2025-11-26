import Link from 'next/link';
import { getNotificationById } from '../../../lib/notifications';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function NotificationDetail({ params }: Props) {
  const { id } = await params;
  const notification = getNotificationById(id);

  if (!notification) {
    return (
      <div className="ml-32 p-6">
        <h2 className="text-lg font-semibold">Notification not found</h2>
        <p className="text-sm text-gray-600 mt-2">The notification you requested could not be found.</p>
        <Link href="/notifications" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
          Back to notifications
        </Link>
      </div>
    );
  }

  return (
    <div className="ml-32 p-6 max-w-3xl">
      <div className="bg-white/60 backdrop-blur-lg rounded-lg p-6 shadow-md border border-white/30">
        <h1 className="text-xl font-bold text-gray-800 mb-2">{notification.title}</h1>
        <p className="text-xs text-gray-500 mb-4">{new Date(notification.createdAt).toLocaleString()}</p>
        <div className="text-gray-800 text-sm">{notification.body}</div>

        <div className="mt-6">
          <Link href="/notifications" className="text-sm text-blue-600 hover:underline">
            Back to notifications
          </Link>
        </div>
      </div>
    </div>
  );
}
