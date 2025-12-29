import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, AlertTriangle, CheckCircle, Eye, Trash2, Reply } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { feedbackItems } from '../adminData';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';

export default function AdminFeedback() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all'
    ? feedbackItems
    : feedbackItems.filter((item) => item.type === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'unread':
        return 'bg-blue-100 text-blue-700';
      case 'read':
        return 'bg-slate-100 text-slate-600';
      case 'resolved':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffHours < 24) {
      return `${diffHours} hours ago`;
    }
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <AdminLayout title="Feedback & Help Requests" subtitle="Review user feedback and support requests">
      <div className="flex gap-2 mb-6">
        {[
          { key: 'all', label: 'All' },
          { key: 'feedback', label: 'Feedback' },
          { key: 'help', label: 'Help Requests' },
        ].map((tab) => (
          <Button
            key={tab.key}
            variant={filter === tab.key ? 'default' : 'outline'}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-200 ${
              item.status === 'unread' ? 'border-l-4 border-l-blue-500' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                item.type === 'help' ? 'bg-red-100' : 'bg-blue-100'
              }`}>
                {item.type === 'help' ? (
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                ) : (
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-slate-900">{item.subject}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    item.type === 'help' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {item.type}
                  </span>
                </div>

                <p className="text-sm text-slate-600 mb-2">
                  From: <span className="font-medium">{item.userName}</span> ({item.userEmail})
                </p>

                <p className="text-slate-600 line-clamp-2">{item.message}</p>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-slate-400">{formatDate(item.submittedAt)}</span>

                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedItem(item)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Reply className="w-4 h-4 mr-1" />
                      Reply
                    </Button>
                    {item.status !== 'resolved' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedItem?.type === 'help' ? (
                <AlertTriangle className="w-5 h-5 text-red-600" />
              ) : (
                <MessageSquare className="w-5 h-5 text-blue-600" />
              )}
              {selectedItem?.subject}
            </DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-muted-foreground">From: </span>
                  <span className="font-medium">{selectedItem.userName}</span>
                </div>
                <span className="text-muted-foreground">{formatDate(selectedItem.submittedAt)}</span>
              </div>

              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-slate-700 whitespace-pre-wrap">{selectedItem.message}</p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1">
                  <Reply className="w-4 h-4 mr-2" />
                  Reply
                </Button>
                {selectedItem.status !== 'resolved' && (
                  <Button variant="lavender" className="flex-1">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark Resolved
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
