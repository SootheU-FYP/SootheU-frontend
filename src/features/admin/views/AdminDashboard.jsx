import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertTriangle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { therapistsApi } from '../api/therapistsApi';
import { feedbackApi } from '../api/feedbackApi';
import { getApiErrorMessage } from '../../../utils/errorHandler';

/* =========================
   Reusable Stat Card
========================= */
const StatCard = ({ title, value, icon: Icon, delay, loading = false }) => {
  const IconTag = Icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-card rounded-2xl p-6 hover-lift"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-1">
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : value}
          </p>
        </div>

        <div className="w-12 h-12 rounded-xl gradient-lavender flex items-center justify-center shadow-soft">
          <IconTag className="w-6 h-6 text-primary-foreground" />
        </div>
      </div>
    </motion.div>
  );
};

/* =========================
   Admin Dashboard
========================= */
export default function AdminDashboard() {
  const [therapists, setTherapists] = useState([]);
  const [feedbackItems, setFeedbackItems] = useState([]);
  const [loadingTherapists, setLoadingTherapists] = useState(true);
  const [loadingFeedback, setLoadingFeedback] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        const [therapistData, feedbackData] = await Promise.all([
          therapistsApi.getPendingTherapists(),
          feedbackApi.getAllFeedback(),
        ]);
        setTherapists(Array.isArray(therapistData) ? therapistData : therapistData.results || []);
        setFeedbackItems(Array.isArray(feedbackData) ? feedbackData : feedbackData.results || []);
      } catch (err) {
        console.error('Error fetching admin data:', err);
        setError(getApiErrorMessage(err, 'Failed to load dashboard data'));
      } finally {
        setLoadingTherapists(false);
        setLoadingFeedback(false);
      }
    };

    fetchData();
  }, []);

  const unreadFeedback = feedbackItems.filter((f) => f.status === 'received').length;
  const pendingCount = therapists.length;

  return (
    <AdminLayout title="Admin Dashboard" subtitle="Overview of platform activity">
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* =========================
         KPI Cards
      ========================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Pending Therapists"
          value={pendingCount}
          icon={Clock}
          delay={0.1}
          loading={loadingTherapists}
        />
        <StatCard
          title="Unread Feedback"
          value={unreadFeedback}
          icon={MessageSquare}
          delay={0.2}
          loading={loadingFeedback}
        />
        <StatCard
          title="Total Feedback"
          value={feedbackItems.length}
          icon={Users}
          delay={0.3}
          loading={loadingFeedback}
        />
        <StatCard
          title="In Progress"
          value={feedbackItems.filter((f) => f.status === 'in_progress').length}
          icon={CheckCircle}
          delay={0.4}
          loading={loadingFeedback}
        />
      </div>

      {/* =========================
         Main Panels
      ========================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* -------- Pending Approvals -------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Pending Approvals</h2>
            <Link
              to="/admin/therapists"
              className="text-primary text-sm font-medium hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {therapists.slice(0, 3).map((therapist) => (
              <div
                key={therapist.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-primary/10"
              >
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">
                    {(
                      therapist.user?.name ||
                      therapist.name ||
                      therapist.full_name ||
                      therapist.user_name ||
                      '?'
                    )
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>

                <div className="flex-1">
                  <p className="font-medium text-foreground">
                    {therapist.user?.name ||
                      therapist.name ||
                      therapist.full_name ||
                      therapist.user_name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {therapist.specializations ||
                      therapist.specialization ||
                      therapist.specialities?.join(', ') ||
                      'N/A'}
                  </p>
                </div>

                <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-600 text-xs font-medium">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* -------- Recent Feedback -------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Recent Feedback</h2>
            <Link to="/admin/feedback" className="text-primary text-sm font-medium hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {feedbackItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-3 rounded-xl bg-primary/10">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {item.subject || item.title}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {item.user_name || item.userName || item.name}
                  </p>
                </div>

                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'received'
                      ? 'bg-blue-400 text-white'
                      : item.status === 'resolved'
                        ? 'bg-primary-light text-primary-dark'
                        : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
