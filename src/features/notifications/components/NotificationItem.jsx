import { Trash2, Bell } from 'lucide-react';
import { NOTIFICATION_CONFIG } from '../notificationConfig';

export default function NotificationItem({
  id,
  type,
  title,
  message,
  is_new,
  created_at,
  onDelete,
}) {
  const config = NOTIFICATION_CONFIG[type] ?? {
    icon: Bell,
    bg: 'bg-gray-100',
  };

  const Icon = config.icon;

  return (
    <div
      className={`flex gap-4 p-4 rounded-2xl border ${
        is_new ? 'bg-primary/5 border-primary/20' : 'bg-white border-border'
      }`}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${config.bg}`}>
        {Icon && <Icon size={20} className="text-[#310b5a]" />}
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-foreground leading-tight">{title}</h2>

              {is_new && (
                <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">New</span>
              )}
            </div>

            <p className="text-sm text-muted-foreground mt-1">
              {new Date(created_at).toLocaleString()}
            </p>

            <p className="text-sm text-muted-foreground mt-2 leading-relaxed text-justify">
              {message}
            </p>
          </div>

          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(id)}
              className="shrink-0 p-2 rounded-full hover:bg-red-50 text-red-500 transition-colors"
              aria-label="Delete notification"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
