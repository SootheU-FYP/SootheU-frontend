import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, CheckCircle, Eye, Loader2, AlertCircle } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { feedbackApi } from '../api/feedbackApi';
import { getApiErrorMessage } from '../../../utils/errorHandler';

const STATUS_OPTIONS = [
  { key: 'received', label: 'Received' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'closed', label: 'Closed' },
];

const statusLabel = (status) =>
  STATUS_OPTIONS.find((option) => option.key === status)?.label || status;

const getStatusColor = (status) => {
  switch (status) {
    case 'received':
      return 'bg-blue-100 text-blue-700';
    case 'in_progress':
      return 'bg-yellow-100 text-yellow-700';
    case 'resolved':
      return 'bg-green-100 text-green-700';
    case 'closed':
      return 'bg-gray-100 text-gray-700';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

export default function AdminFeedback() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await feedbackApi.getAllFeedback();
        setFeedbackItems(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error('Error fetching feedback:', err);
        setError(getApiErrorMessage(err, 'Failed to load feedback'));
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  const handleStatusUpdate = async (feedbackId, newStatus) => {
    try {
      setUpdatingId(feedbackId);
      await feedbackApi.updateFeedbackStatus(feedbackId, newStatus);
      setFeedbackItems((prev) =>
        prev.map((item) => (item.id === feedbackId ? { ...item, status: newStatus } : item))
      );
      if (selectedItem?.id === feedbackId) {
        setSelectedItem({ ...selectedItem, status: newStatus });
      }
    } catch (err) {
      console.error('Error updating feedback status:', err);
      alert(getApiErrorMessage(err, 'Failed to update feedback status'));
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredItems = feedbackItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'received') return item.status === 'received';
    if (filter === 'in_progress') return item.status === 'in_progress';
    if (filter === 'resolved') return item.status === 'resolved';
    if (filter === 'closed') return item.status === 'closed';
    return true;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffHours < 24) return `${diffHours} hours ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <AdminLayout
        title="Feedback & Help Requests"
        subtitle="Review user feedback and support requests"
      >
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
            <p className="text-muted-foreground">Loading feedback...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Feedback & Help Requests"
      subtitle="Review user feedback and support requests"
    >
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { key: 'all', label: 'All' },
          { key: 'received', label: 'Received' },
          { key: 'in_progress', label: 'In Progress' },
          { key: 'resolved', label: 'Resolved' },
          { key: 'closed', label: 'Closed' },
        ].map((tab) => (
          <Button
            key={tab.key}
            variant={filter === tab.key ? 'default' : 'outline'}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label} (
            {
              feedbackItems.filter((f) => {
                if (tab.key === 'all') return true;
                return f.status === tab.key;
              }).length
            }
            )
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">No feedback items found</div>
        ) : (
          filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`glass-card rounded-2xl p-6 ${item.status === 'received' ? 'border-l-4 border-l-primary' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{item.subject || item.title}</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}
                    >
                      {statusLabel(item.status)}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-2">
                    From:{' '}
                    <span className="font-medium text-foreground">
                      {item.user_name || item.userName || item.name}
                    </span>{' '}
                    ({item.user_email || item.userEmail || item.email})
                  </p>

                  <p className="text-muted-foreground line-clamp-2">
                    {item.message || item.description}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-muted-foreground">
                      {formatDate(item.created_at || item.submittedAt)}
                    </span>
                    <div className="flex flex-wrap gap-2 justify-end">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedItem(item)}>
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      {item.status !== 'resolved' && item.status !== 'closed' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-green-500 hover:text-green-700 hover:bg-green-100"
                          onClick={() => handleStatusUpdate(item.id, 'resolved')}
                          disabled={updatingId === item.id}
                        >
                          {updatingId === item.id ? (
                            <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                          ) : (
                            <CheckCircle className="w-4 h-4 mr-1" />
                          )}
                          Resolve
                        </Button>
                      )}
                      {item.status === 'received' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-500 hover:text-blue-700 hover:bg-blue-100"
                          onClick={() => handleStatusUpdate(item.id, 'in_progress')}
                          disabled={updatingId === item.id}
                        >
                          {updatingId === item.id ? (
                            <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                          ) : (
                            <MessageSquare className="w-4 h-4 mr-1" />
                          )}
                          In Progress
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-lg glass-card">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <MessageSquare className="w-5 h-5 text-primary" />
              {selectedItem?.subject || selectedItem?.title}
            </DialogTitle>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-muted-foreground">From: </span>
                  <span className="font-medium text-foreground">
                    {selectedItem.user_name || selectedItem.userName || selectedItem.name}
                  </span>
                </div>
                <span className="text-muted-foreground">
                  {formatDate(selectedItem.created_at || selectedItem.submittedAt)}
                </span>
              </div>

              <div className="bg-secondary rounded-xl p-4">
                <p className="text-foreground whitespace-pre-wrap">
                  {selectedItem.message || selectedItem.description}
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-muted-foreground">
                  Update status
                </label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((option) => (
                    <Button
                      key={option.key}
                      variant={selectedItem.status === option.key ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleStatusUpdate(selectedItem.id, option.key)}
                      disabled={updatingId === selectedItem.id}
                    >
                      {updatingId === selectedItem.id && selectedItem.status !== option.key ? (
                        <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                      ) : null}
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
