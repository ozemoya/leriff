import Link from 'next/link';
import { getNotifications } from '../../lib/notifications';

export default function NotificationsPage() {
  const notifications = getNotifications();

  return (
    <div className="ml-32 p-6">
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Notifications</h1>

        <div className="space-y-3">
          {notifications.map((n) => (
            <Link
              key={n.id}
              href={`/notifications/${n.id}`}
              className={`block p-4 rounded-lg border border-white/30 bg-white/60 hover:bg-white/80 transition-shadow shadow-md ${n.read ? 'opacity-70' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{n.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">{n.body}</p>
                </div>
                <div className="text-xs text-gray-500 ml-4">
                  {new Date(n.createdAt).toLocaleString()}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
