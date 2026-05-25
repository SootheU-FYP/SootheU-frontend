import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { Dialog, DialogContent } from '../../../components/ui/dialog';
import { useToast } from '../../../hooks/use-toast';

import NotificationItem from '../components/NotificationItem';
import { notificationController } from '../controllers/notification.controller';

export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const { toast } = useToast();

  const fetchNotifications = async () => {
    try {
      const data = await notificationController.getNotifications();
      setNotifications(data);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();

    return () => {
      void notificationController.markAllRead();
    };
  }, []);

  const handleClearAll = async () => {
    try {
      await notificationController.deleteAllNotifications();
      setNotifications([]);

      toast({
        variant: 'success',
        title: 'Notifications cleared',
        description: 'All notifications were removed.',
      });
    } catch (error) {
      console.error('Failed to clear notifications:', error);

      toast({
        variant: 'destructive',
        title: 'Action failed',
        description: 'Could not clear notifications.',
      });
    }
  };

  const handleDeleteSingle = async (id) => {
    try {
      await notificationController.deleteNotification(id);

      setNotifications((prev) => prev.filter((n) => n.id !== id));

      toast({
        variant: 'success',
        title: 'Notification removed',
        description: 'The notification was deleted successfully.',
      });
    } catch (error) {
      console.error('Failed to delete notification:', error);

      toast({
        variant: 'destructive',
        title: 'Delete failed',
        description: 'Could not delete notification.',
      });
    }
  };

  const newCount = notifications.filter((n) => n.is_new).length;

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center gradient-soft">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
              Notifications
              {newCount > 0 && (
                <span className="ml-3 text-sm font-normal bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {newCount} +
                </span>
              )}
            </h1>
            <p className="text-muted-foreground text-lg">
              Stay updated on your appointments and activity
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground py-6 rounded-full"
            onClick={() => setShowClearConfirm(true)}
          >
            <Trash2 className="!w-5 !h-5 mr-1" />
            <span className="hidden md:block">Clear all</span>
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
            {notifications.length > 0 ? (
              notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NotificationItem {...notification} onDelete={handleDeleteSingle} />
                </motion.div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-10">No notifications yet</div>
            )}
          </div>
        </ScrollArea>
      </motion.div>

      <Dialog open={showClearConfirm} onOpenChange={setShowClearConfirm}>
        <DialogContent className="sm:max-w-md w-[90%] rounded-3xl p-0 overflow-hidden">
          <div className="p-8 text-center">
            <div className="mx-auto mb-5 w-20 h-20 rounded-full bg-primary flex items-center justify-center">
              <Trash2 className="w-10 h-10 text-primary-foreground" />
            </div>

            <h2 className="text-2xl font-semibold text-primary mb-2">Delete all notifications?</h2>

            <p className="text-muted-foreground">
              This will permanently remove all your notifications.
            </p>

            <div className="mt-8 flex gap-3">
              <Button
                variant="destructive"
                className="flex-1 rounded-full"
                onClick={async () => {
                  await handleClearAll();
                  setShowClearConfirm(false);
                }}
              >
                Delete
              </Button>
              <Button
                variant="outline"
                className="flex-1 rounded-full"
                onClick={() => setShowClearConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
