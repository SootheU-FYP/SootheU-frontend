import { motion } from 'framer-motion';
import { Users, MessageSquare, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { pendingTherapists, feedbackItems } from '../adminData';

const StatCard = ({ title, value, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
      </div>
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </motion.div>
);

export default function AdminDashboard() {
  const unreadFeedback = feedbackItems.filter((f) => f.status === 'unread').length;
  const pendingCount = pendingTherapists.length;

  return (
    <AdminLayout title="Admin Dashboard" subtitle="Overview of platform activity">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Pending Therapists"
          value={pendingCount}
          icon={Clock}
          color="bg-amber-500"
          delay={0.1}
        />
        <StatCard
          title="Unread Feedback"
          value={unreadFeedback}
          icon={MessageSquare}
          color="bg-blue-500"
          delay={0.2}
        />
        <StatCard
          title="Total Therapists"
          value={12}
          icon={Users}
          color="bg-green-500"
          delay={0.3}
        />
        <StatCard
          title="Active Users"
          value={284}
          icon={CheckCircle}
          color="bg-purple-500"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">Pending Approvals</h2>
            <Link to="/admin/therapists" className="text-primary text-sm font-medium hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {pendingTherapists.slice(0, 3).map((therapist) => (
              <div
                key={therapist.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-50"
              >
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{therapist.name}</p>
                  <p className="text-sm text-slate-500">{therapist.specialization}</p>
                </div>
                <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-medium">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900">Recent Feedback</h2>
            <Link to="/admin/feedback" className="text-primary text-sm font-medium hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {feedbackItems.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-50"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  item.type === 'help' ? 'bg-red-100' : 'bg-blue-100'
                }`}>
                  {item.type === 'help' ? (
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  ) : (
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 truncate">{item.subject}</p>
                  <p className="text-sm text-slate-500">{item.userName}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.status === 'unread'
                    ? 'bg-blue-100 text-blue-700'
                    : item.status === 'resolved'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-100 text-slate-600'
                }`}>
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
