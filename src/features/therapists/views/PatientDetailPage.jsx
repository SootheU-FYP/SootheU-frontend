import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { patients, appointments } from '../model/data/mockData';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  FileText,
  MessageCircle,
  Activity,
} from 'lucide-react';

function PatientDetailPage() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [patientAppointments, setPatientAppointments] = useState([]);

  useEffect(() => {
    const foundPatient = patients.find((p) => p.id === parseInt(patientId));
    setPatient(foundPatient);

    const patientApts = appointments.filter((apt) => apt.patientId === parseInt(patientId));
    setPatientAppointments(patientApts);
  }, [patientId]);

  if (!patient) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <h2 className="text-2xl font-bold text-primary mb-4">Patient not found</h2>
          <Button variant="lavender" onClick={() => navigate('/therapist/patients')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Patients
          </Button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/therapist/patients')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Patients
        </Button>

        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          Patient <span className="text-primary">Profile</span>
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-card rounded-2xl p-6 shadow-soft text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl font-bold text-primary">
                {patient.avatar || patient.name?.charAt(0)}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-1">{patient.name}</h2>
            <p className="text-muted-foreground mb-4">{patient.visitReason}</p>

            <div className="flex items-center justify-center gap-2 text-sm mb-6">
              <span
                className={`px-3 py-1 rounded-full ${
                  patient.status === 'Active'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                }`}
              >
                {patient.status || 'Active'}
              </span>
            </div>

            <div className="space-y-3 text-left border-t border-border pt-4">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{patient.email || 'No email provided'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{patient.phone || 'No phone provided'}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  Last visit: {new Date(patient.lastVisit).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <Button variant="lavender" className="w-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Send Message
              </Button>
              <Button variant="outline" className="w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Session History</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-primary/5 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-primary">{patient.sessions || 12}</div>
                <div className="text-sm text-muted-foreground">Total Sessions</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-green-600">
                  {patientAppointments.filter((a) => a.status === 'completed').length || 10}
                </div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-amber-600">
                  {patientAppointments.filter((a) => a.status === 'scheduled').length || 2}
                </div>
                <div className="text-sm text-muted-foreground">Upcoming</div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Upcoming Appointments</h3>
            </div>

            {patientAppointments.filter((a) => a.status === 'scheduled').length > 0 ? (
              <div className="space-y-3">
                {patientAppointments
                  .filter((a) => a.status === 'scheduled')
                  .map((apt, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{apt.date}</div>
                          <div className="text-sm text-muted-foreground">{apt.time}</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No upcoming appointments</p>
                <Button
                  variant="lavender"
                  className="mt-4"
                  onClick={() => navigate('/therapist/calendar')}
                >
                  Schedule Now
                </Button>
              </div>
            )}
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Session Notes</h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Session #{patient.sessions || 12}</span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(patient.lastVisit).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Patient showed improvement in anxiety management techniques. Discussed coping
                  strategies for work-related stress. Recommended continuing mindfulness exercises.
                </p>
              </div>

              <Button variant="outline" className="w-full">
                <FileText className="w-4 h-4 mr-2" />
                View All Notes
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}

export default PatientDetailPage;
