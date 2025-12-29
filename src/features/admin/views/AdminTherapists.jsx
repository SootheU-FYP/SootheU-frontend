import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Eye, FileText, Mail, Briefcase, Award } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { pendingTherapists, approvedTherapists } from '../adminData';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';

export default function AdminTherapists() {
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');

  const therapists = activeTab === 'pending' ? pendingTherapists : approvedTherapists;

  const handleApprove = (id) => {
    console.log('Approving therapist:', id);
  };

  const handleReject = (id) => {
    console.log('Rejecting therapist:', id);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <AdminLayout title="Therapist Management" subtitle="Review and approve therapist applications">
      <div className="flex gap-2 mb-6">
        <Button
          variant={activeTab === 'pending' ? 'default' : 'outline'}
          onClick={() => setActiveTab('pending')}
        >
          Pending ({pendingTherapists.length})
        </Button>
        <Button
          variant={activeTab === 'approved' ? 'default' : 'outline'}
          onClick={() => setActiveTab('approved')}
        >
          Approved ({approvedTherapists.length})
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Therapist</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Specialization</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Experience</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">License</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                  {activeTab === 'pending' ? 'Submitted' : 'Approved'}
                </th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {therapists.map((therapist, index) => (
                <motion.tr
                  key={therapist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold">
                          {therapist.name.split(' ').map((n) => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{therapist.name}</p>
                        <p className="text-sm text-slate-500">{therapist.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{therapist.specialization}</td>
                  <td className="px-6 py-4 text-slate-600">{therapist.experience}</td>
                  <td className="px-6 py-4 text-slate-600 font-mono text-sm">{therapist.license}</td>
                  <td className="px-6 py-4 text-slate-600">
                    {formatDate(therapist.submittedAt || therapist.approvedAt)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedTherapist(therapist)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      {activeTab === 'pending' && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            onClick={() => handleApprove(therapist.id)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleReject(therapist.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <Dialog open={!!selectedTherapist} onOpenChange={() => setSelectedTherapist(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Therapist Details</DialogTitle>
          </DialogHeader>
          {selectedTherapist && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">
                    {selectedTherapist.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{selectedTherapist.name}</h3>
                  <p className="text-muted-foreground">{selectedTherapist.specialization}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedTherapist.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedTherapist.experience}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Award className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedTherapist.license}</span>
                </div>
              </div>

              {selectedTherapist.documents && (
                <div>
                  <p className="text-sm font-medium mb-2">Documents</p>
                  <div className="flex gap-2">
                    {selectedTherapist.documents.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-center gap-2 px-3 py-2 bg-slate-100 rounded-lg text-sm"
                      >
                        <FileText className="w-4 h-4" />
                        {doc}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'pending' && (
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      handleReject(selectedTherapist.id);
                      setSelectedTherapist(null);
                    }}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    variant="lavender"
                    className="flex-1"
                    onClick={() => {
                      handleApprove(selectedTherapist.id);
                      setSelectedTherapist(null);
                    }}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
