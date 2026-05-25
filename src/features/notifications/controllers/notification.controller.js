import API from '../../../utils/API';

/**
 * Transform DRF notification -> frontend UI notification
 */
const mapNotification = (notification) => ({
  id: notification.id,
  title: notification.title,
  message: notification.message,

  // UI expects `is_new`
  is_new: !notification.is_read,

  // use metadata.type if available
  type: notification.metadata?.type || 'default',

  created_at: notification.created_at,
  metadata: notification.metadata,
});

export const notificationController = {
  async getNotifications() {
    const response = await API.get('/notifications/in-app/');
    return response.data.map(mapNotification);
  },

  async markAllRead() {
    await API.patch('/notifications/in-app/mark-all-read/');
  },

  async deleteNotification(notificationId) {
    await API.delete(`/notifications/in-app/${notificationId}/delete/`);
  },

  async deleteAllNotifications() {
    await API.delete('/notifications/in-app/delete-all/');
  },
};
