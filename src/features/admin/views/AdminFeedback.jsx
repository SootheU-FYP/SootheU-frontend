import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, AlertTriangle, CheckCircle, Eye, Reply } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { feedbackItems } from '../adminData';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';

export default function AdminFeedback() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredItems =
    filter === 'all' ? feedbackItems : feedbackItems.filter((item) => item.type === filter);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffHours < 24) return `${diffHours} hours ago`;

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <AdminLayout
      title="Feedback & Help Requests"
      subtitle="Review user feedback and support requests"
    >
      {/* ================= Filters ================= */}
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

      {/* ================= Feedback List ================= */}
      <div className="space-y-4">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className={`glass-card rounded-2xl p-6 ${
              item.status === 'unread' ? 'border-l-4 border-l-primary' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                {item.type === 'help' ? (
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                ) : (
                  <MessageSquare className="w-6 h-6 text-primary" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground">{item.subject}</h3>

                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      item.status === 'unread'
                        ? 'bg-blue-400 text-white'
                        : item.status === 'resolved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {item.status}
                  </span>

                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      item.type === 'help'
                        ? 'bg-destructive/10 text-destructive'
                        : 'bg-primary/10 text-primary'
                    }`}
                  >
                    {item.type}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-2">
                  From: <span className="font-medium text-foreground">{item.userName}</span> (
                  {item.userEmail})
                </p>

                <p className="text-muted-foreground line-clamp-2">{item.message}</p>

                {/* Actions */}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-muted-foreground">
                    {formatDate(item.submittedAt)}
                  </span>

                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setSelectedItem(item)}>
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
                        className="text-green-500 hover:text-green-700 hover:bg-green-100"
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

      {/* ================= View Dialog ================= */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-lg glass-card">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              {selectedItem?.type === 'help' ? (
                <AlertTriangle className="w-5 h-5 text-destructive" />
              ) : (
                <MessageSquare className="w-5 h-5 text-primary" />
              )}
              {selectedItem?.subject}
            </DialogTitle>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-muted-foreground">From: </span>
                  <span className="font-medium text-foreground">{selectedItem.userName}</span>
                </div>
                <span className="text-muted-foreground">
                  {formatDate(selectedItem.submittedAt)}
                </span>
              </div>

              <div className="bg-secondary rounded-xl p-4">
                <p className="text-foreground whitespace-pre-wrap">{selectedItem.message}</p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1">
                  <Reply className="w-4 h-4 mr-2" />
                  Reply
                </Button>

                {selectedItem.status !== 'resolved' && (
                  <Button className="flex-1 bg-primary text-primary-foreground">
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
