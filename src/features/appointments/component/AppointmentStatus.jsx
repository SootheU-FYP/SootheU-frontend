import { GoCheckCircleFill } from 'react-icons/go';
import { BsFillXCircleFill } from 'react-icons/bs';
import '../../../styles/global.css';
import { Button } from '../../../components/ui/button';
const STATUS_CONFIG = {
  success: {
    bg: 'primary',
    icon: GoCheckCircleFill,
  },
  error: {
    bg: 'destructive',
    icon: BsFillXCircleFill,
  },
};

export default function AppointmentStatus({
  status = 'success',
  title,
  description,
  primaryAction,
  secondaryAction,
}) {
  const Icon = STATUS_CONFIG[status].icon;
  const bgColor = STATUS_CONFIG[status].bg;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-7 text-center shadow-xl">
        {/* Icon Wrapper */}
        <div className="relative mx-auto mb-4 flex h-24 w-24 items-center justify-center">
          {/* Floating dots */}
          <span
            className={`absolute -top-2 left-1/2 h-2 w-2 rounded-full bg-${bgColor} opacity-60 animate-float [animation-delay:0s]`}
          />
          <span
            className={`absolute top-4 -right-2 h-3 w-3 rounded-full bg-${bgColor} opacity-50 animate-float [animation-delay:0.5s]`}
          />
          <span
            className={`absolute bottom-3 -left-3 h-4 w-4 rounded-full bg-${bgColor} opacity-40 animate-float [animation-delay:1s]`}
          />
          <span
            className={`absolute top-4 -left-5 h-3 w-3 rounded-full bg-${bgColor} opacity-40 animate-float [animation-delay:1s]`}
          />
          <span
            className={`absolute bottom-6 -right-3 h-2 w-2 rounded-full bg-${bgColor} opacity-50 animate-float [animation-delay:1.5s]`}
          />
          <span
            className={`absolute -bottom-2 right-6 h-1.5 w-1.5 rounded-full bg-${bgColor} opacity-50 animate-float [animation-delay:1.5s]`}
          />
          <span
            className={`absolute top-1 left-3 h-2 w-2 rounded-full bg-${bgColor} opacity-40 animate-float [animation-delay:2s]`}
          />

          {/* Main circle */}
          <div
            className={`flex h-23 w-23 items-center justify-center rounded-full p-5 bg-${bgColor} shadow-lg`}
          >
            <Icon className="h-10 w-10 text-white" />
          </div>
        </div>

        {/* Title */}
        <h2
          className={`mb-2 text-xl font-semibold text-${status == 'error' ? 'destructive' : 'primary'} font-bold`}
        >
          {title}
        </h2>

        {/* Description */}
        <p className="mb-6 text-sm text-gray-600">{description}</p>

        {/* Actions */}
        <div className="space-y-3">
          {primaryAction && (
            <Button
              variant="lavender"
              size="default"
              className="w-full py-6 rounded-full text-md"
              onClick={primaryAction.onClick}
            >
              {primaryAction.label}
            </Button>
          )}

          {secondaryAction && (
            <Button
              variant="soft"
              size="default"
              className="w-full py-6 rounded-full text-md"
              onClick={secondaryAction.onClick}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
