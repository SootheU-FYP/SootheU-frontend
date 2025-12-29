import { motion } from 'framer-motion';
import { Trash2, Calendar, CreditCard, CheckCircle, XCircle, Bell } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { ScrollArea } from '../../../components/ui/scroll-area';

const notifications = [
  {
    id: 1,
    type: 'appointment_cancelled',
    title: 'Appointment Cancelled',
    message:
      'You have successfully canceled your appointment with Dr. Alan Watson on December 24, 2024, 13:00 p.m. 80% of the funds will be returned to your account.',
    created_at: '2025-12-24T15:36:00Z',
    is_new: true,
  },
  {
    id: 2,
    type: 'appointment_scheduled',
    title: 'Schedule Changed',
    message:
      "You have successfully changed schedule an appointment with Dr. Alan Watson on December 24, 2024, 13:00 p.m. Don't forget to activate your reminder.",
    created_at: '2025-12-23T09:23:00Z',
    is_new: true,
  },
  {
    id: 3,
    type: 'appointment_success',
    title: 'Appointment Success!',
    message:
      "You have successfully booked an appointment with Dr. Alan Watson on December 24, 2024, 10:00 am. Don't forget to activate your reminder.",
    created_at: '2025-12-19T18:35:00Z',
    is_new: false,
  },
  {
    id: 4,
    type: 'payment',
    title: 'Payment Successful',
    message:
      'Payment for your appointment with Dr. Alan Watson on December 24, 2024, has been successfully processed. Thank you for using our service!',
    created_at: '2025-12-12T15:38:00Z',
    is_new: false,
  },
];

const getIcon = (type) => {
  switch (type) {
    case 'appointment_cancelled':
      return <XCircle className="w-5 h-5 text-destructive" />;
    case 'appointment_scheduled':
      return <Calendar className="w-5 h-5 text-primary" />;
    case 'appointment_success':
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'payment':
      return <CreditCard className="w-5 h-5 text-primary" />;
    default:
      return <Bell className="w-5 h-5 text-muted-foreground" />;
  }
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

function NotificationCard({ notification, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`p-4 rounded-2xl border transition-all ${
        notification.is_new
          ? 'bg-primary/5 border-primary/20'
          : 'bg-card border-border/50'
      }`}
    >
      <div className="flex gap-4">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
          {getIcon(notification.type)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                {notification.title}
                {notification.is_new && (
                  <span className="w-2 h-2 rounded-full bg-primary" />
                )}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {formatDate(notification.created_at)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Notification() {
  const newCount = notifications.filter((n) => n.is_new).length;

  return (
    <PageLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
              Notifications
              {newCount > 0 && (
                <span className="ml-3 text-sm font-normal bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {newCount} new
                </span>
              )}
            </h1>
            <p className="text-muted-foreground text-lg">Stay updated on your appointments and activity</p>
          </div>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Trash2 className="w-4 h-4 mr-2" />
            Clear all
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                index={index}
              />
            ))}
          </div>
        </ScrollArea>
      </motion.div>
    </PageLayout>
  );
}
