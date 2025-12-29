import { NOTIFICATION_CONFIG } from '../notificationConfig';

export default function NotificationItem({ type, title, message, is_new, created_at }) {
  const config = NOTIFICATION_CONFIG[type] ?? {
    icon: '🔔',
    bg: 'bg-gray-100',
  };
  const Icon = config.icon;
  return (
    <div className="flex gap-4 bg-white p-4 rounded-2xl">
      {/* Icon */}
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${config.bg}`}>
        {Icon && <Icon size={20} className="text-[#310b5a]" />}
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold text-[#310b5a] leading-tight">{title}</h2>

          {is_new && (
            <span className="text-xs bg-[#793eab] text-white px-2 py-0.5 rounded-full">New</span>
          )}
        </div>

        <p className="text-sm text-[#793eab]/70 mt-0.5">{new Date(created_at).toLocaleString()}</p>

        <p className="text-sm text-[#310b5a]/80 mt-2 leading-relaxed text-justify">{message}</p>
      </div>
    </div>
  );
}
