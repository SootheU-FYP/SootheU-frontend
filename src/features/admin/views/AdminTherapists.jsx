import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Eye, Mail, Briefcase, Award, AlertCircle, Loader2 } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { therapistsApi } from '../api/therapistsApi';
import { getApiErrorMessage } from '../../../utils/errorHandler';

const getDisplayName = (therapist) =>
  therapist.user?.name || therapist.name || therapist.full_name || therapist.user_name || 'N/A';

const getEmail = (therapist) =>
  therapist.user?.email || therapist.user_email || therapist.email || 'N/A';

const formatArray = (items) => (Array.isArray(items) && items.length ? items.join(', ') : 'N/A');

export default function AdminTherapists() {
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingId, setProcessingId] = useState(null);

  useEffect(() => {
    const fetchTherapists = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await therapistsApi.getPendingTherapists();
        setTherapists(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error('Error fetching therapists:', err);
        setError(getApiErrorMessage(err, 'Failed to load therapists'));
      } finally {
        setLoading(false);
      }
    };

    fetchTherapists();
  }, []);

  const handleApprove = async (id) => {
    try {
      setProcessingId(id);
      await therapistsApi.approveTherapist(id);
      setTherapists((prev) => prev.filter((t) => t.id !== id));
      if (selectedTherapist?.id === id) {
        setSelectedTherapist(null);
      }
    } catch (err) {
      console.error('Error approving therapist:', err);
      alert(getApiErrorMessage(err, 'Failed to approve therapist'));
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this therapist application?')) {
      return;
    }

    try {
      setProcessingId(id);
      await therapistsApi.rejectTherapist(id);
      setTherapists((prev) => prev.filter((t) => t.id !== id));
      if (selectedTherapist?.id === id) {
        setSelectedTherapist(null);
      }
    } catch (err) {
      console.error('Error rejecting therapist:', err);
      alert(getApiErrorMessage(err, 'Failed to reject therapist'));
    } finally {
      setProcessingId(null);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <AdminLayout
        title="Therapist Management"
        subtitle="Review and approve therapist applications"
      >
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
            <p className="text-muted-foreground">Loading therapists...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Therapist Management" subtitle="Review and approve therapist applications">
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <div className="overflow-hidden">
          <table className="w-full min-w-full table-fixed">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                  Therapist
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Email</th>
                <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600 w-[90px]">
                  Status
                </th>
                <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600 w-[90px]">
                  Charge
                </th>
                <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600 w-[110px]">
                  Duration
                </th>
                <th className="text-left px-4 py-4 text-sm font-semibold text-slate-600 w-[120px]">
                  Submitted
                </th>
                <th className="text-right px-4 py-4 text-sm font-semibold text-slate-600 w-[150px]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {therapists.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-muted-foreground">
                    No pending therapist applications
                  </td>
                </tr>
              ) : (
                therapists.map((therapist, index) => (
                  <motion.tr
                    key={therapist.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 align-top min-w-[180px]">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-semibold">
                            {getDisplayName(therapist)
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 truncate">
                            {getDisplayName(therapist)}
                          </p>
                          <p className="text-sm text-slate-500 truncate">
                            {therapist.status || 'N/A'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 min-w-[180px] break-words">
                      {getEmail(therapist)}
                    </td>
                    <td className="px-4 py-4 text-slate-600 min-w-[90px]">
                      {therapist.status || 'N/A'}
                    </td>
                    <td className="px-4 py-4 text-slate-600 min-w-[90px]">
                      {therapist.session_charge != null ? `$${therapist.session_charge}` : 'N/A'}
                    </td>
                    <td className="px-4 py-4 text-slate-600 min-w-[100px]">
                      {therapist.session_duration != null
                        ? `${therapist.session_duration} min`
                        : 'N/A'}
                    </td>
                    <td className="px-4 py-4 text-slate-600 min-w-[120px]">
                      {formatDate(therapist.created_at || therapist.submittedAt)}
                    </td>
                    <td className="px-4 py-4 min-w-[150px]">
                      <div className="flex items-center justify-end gap-2 whitespace-nowrap">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedTherapist(therapist)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                          onClick={() => handleApprove(therapist.id)}
                          disabled={processingId === therapist.id}
                        >
                          {processingId === therapist.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleReject(therapist.id)}
                          disabled={processingId === therapist.id}
                        >
                          {processingId === therapist.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <X className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      <Dialog open={!!selectedTherapist} onOpenChange={() => setSelectedTherapist(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] glass-card overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-foreground">Therapist Application Preview</DialogTitle>
          </DialogHeader>

          {selectedTherapist && (
            <div className="space-y-6 overflow-y-auto max-h-[72vh] pr-2 sm:pr-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xl">
                  {getDisplayName(selectedTherapist)
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {getDisplayName(selectedTherapist)}
                  </h3>
                  <p className="text-muted-foreground">
                    Status: {selectedTherapist.status || 'N/A'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-muted-foreground text-xs">Email</p>
                    <p className="text-foreground">{getEmail(selectedTherapist)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground text-xs">Verified</p>
                    <p className="text-foreground">
                      {selectedTherapist.pmcd_verified != null
                        ? selectedTherapist.pmcd_verified
                          ? 'Yes'
                          : 'No'
                        : 'N/A'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground text-xs">Charge</p>
                    <p className="text-foreground">
                      {selectedTherapist.session_charge != null
                        ? `$${selectedTherapist.session_charge}`
                        : 'N/A'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-muted-foreground text-xs">Duration</p>
                    <p className="text-foreground">
                      {selectedTherapist.session_duration != null
                        ? `${selectedTherapist.session_duration} min`
                        : 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground text-xs">Subscription Type</p>
                    <p className="text-foreground">
                      {selectedTherapist.subscription_type || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Average Rating</p>
                    <p className="text-foreground">{selectedTherapist.average_rating ?? 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Subscription Start</p>
                    <p className="text-foreground">
                      {formatDate(selectedTherapist.subscription_start)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Subscription End</p>
                    <p className="text-foreground">
                      {formatDate(selectedTherapist.subscription_end)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground text-xs">Created At</p>
                    <p className="text-foreground">{formatDate(selectedTherapist.created_at)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Updated At</p>
                    <p className="text-foreground">{formatDate(selectedTherapist.updated_at)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <p className="text-muted-foreground text-xs">Specialities</p>
                    <p className="text-foreground">{formatArray(selectedTherapist.specialities)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Languages</p>
                    <p className="text-foreground">{formatArray(selectedTherapist.languages)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Certificates</p>
                    <p className="text-foreground">{formatArray(selectedTherapist.certificates)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Achievements</p>
                    <p className="text-foreground">{formatArray(selectedTherapist.achievements)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Educations</p>
                    <p className="text-foreground">{formatArray(selectedTherapist.educations)}</p>
                  </div>
                </div>
              </div>

              {selectedTherapist.prof_details ? (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-muted-foreground text-xs uppercase tracking-[0.2em] mb-2">
                    Professional Details
                  </p>
                  <p className="text-foreground whitespace-pre-wrap">
                    {selectedTherapist.prof_details}
                  </p>
                </div>
              ) : null}

              <div className="space-y-2">
                <p className="text-muted-foreground text-xs">Submitted</p>
                <p className="text-foreground">
                  {formatDate(selectedTherapist.created_at || selectedTherapist.submittedAt)}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 sm:flex-row">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleReject(selectedTherapist.id)}
                  disabled={processingId === selectedTherapist.id}
                >
                  {processingId === selectedTherapist.id ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <X className="w-4 h-4 mr-2" />
                  )}
                  Reject
                </Button>
                <Button
                  variant="default"
                  className="flex-1"
                  onClick={() => handleApprove(selectedTherapist.id)}
                  disabled={processingId === selectedTherapist.id}
                >
                  {processingId === selectedTherapist.id ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4 mr-2" />
                  )}
                  Approve
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
