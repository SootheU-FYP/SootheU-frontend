import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaCircleArrowLeft, FaTrash } from 'react-icons/fa6';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';

import { useEffect } from 'react';
import { getAppointmentDetail } from '../../appointments/controllers/Appointments.controller';
import {
  getPaymentMethods,
  removePaymentMethod,
  createPaymentIntent,
} from '../controllers/Payment.controller';

/* -------------------- COMPONENT -------------------- */

export default function Payment() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();

  const [appointment, setAppointment] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);

  // selected payment method id (numeric)
  const [selectedMethod, setSelectedMethod] = useState(null);

  // delete confirmation modal state
  const [methodToDelete, setMethodToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // CTA loading state
  const [payLoading, setPayLoading] = useState(false);
  const [error, setError] = useState('');

  const total = appointment ? appointment.fee : 0;
  const pricing = {
    sessionFee: appointment ? appointment.fee : 0,
    platformFee: appointment ? appointment.fee * 0.1 : 0, // Example: 10% platform fee
  };

  /* ---------- Load Appointment & Payment Methods ---------- */
  useEffect(() => {
    const fetchPaymentPageData = async () => {
      try {
        setLoading(true);

        const [appointmentData, methodsData] = await Promise.all([
          getAppointmentDetail(appointmentId),
          getPaymentMethods(),
        ]);

        setAppointment(appointmentData);
        setPaymentMethods(methodsData);

        const defaultMethod = methodsData.find((m) => m.is_default);

        if (defaultMethod) {
          setSelectedMethod(defaultMethod.id);
        }
      } catch (error) {
        console.error('Failed to load payment page:', error);
      } finally {
        setLoading(false);
      }
    };

    if (appointmentId) {
      fetchPaymentPageData();
    }
  }, [appointmentId]);

  /* ---------- Radio Button Component ---------- */
  const Radio = ({ checked }) => (
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        checked ? 'border-primary' : 'border-gray-300'
      }`}
    >
      {checked && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
    </div>
  );

  /* ---------- Payment Handlers ---------- */
  const handleContinueAndPay = async () => {
    try {
      setPayLoading(true);
      setError('');

      if (!selectedMethod) {
        setError('Please select a payment method first.');
        return;
      }

      // Call backend to create payment intent for this appointment
      await createPaymentIntent(appointmentId, selectedMethod);

      // Continue to review / next step after successful intent creation
      navigate(`/appointments/${appointmentId}/book/review`);
    } catch (err) {
      console.error('Failed to create payment intent:', err);
      setError('Payment could not be initiated.');
    } finally {
      setPayLoading(false);
    }
  };

  const openDeleteConfirm = (method, e) => {
    e.stopPropagation();
    setMethodToDelete(method);
  };

  const closeDeleteConfirm = () => {
    if (deleteLoading) return;
    setMethodToDelete(null);
  };

  const handleDeleteMethod = async () => {
    try {
      if (!methodToDelete) return;

      setDeleteLoading(true);
      setError('');

      await removePaymentMethod(methodToDelete.id);

      setPaymentMethods((prev) => prev.filter((m) => m.id !== methodToDelete.id));

      // If deleted method was selected, move selection to another method
      setSelectedMethod((prev) => {
        if (prev !== methodToDelete.id) return prev;
        const remaining = paymentMethods.filter((m) => m.id !== methodToDelete.id);
        return remaining[0]?.id ?? null;
      });

      setMethodToDelete(null);
    } catch (err) {
      console.error('Failed to delete payment method:', err);
      setError('Failed to delete payment method.');
    } finally {
      setDeleteLoading(false);
    }
  };

  /* ---------- Loading State ---------- */

  if (loading) {
    return (
      <PageLayout>
        <div className="absolute inset-0 flex items-center justify-center gradient-soft">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </PageLayout>
    );
  }
  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        {/* HEADER */}
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2">
            <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
          </button>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              Payments
            </h2>
            <p className="text-muted-foreground text-lg mt-1">
              All transactions are secure & encrypted
            </p>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8">
          {/* LEFT — PAYMENT DETAILS */}
          <div className="space-y-6">
            <div className="p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-base mb-4">Payment Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-muted-foreground">Therapist</span>
                  <span>{appointment?.therapist_name}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-muted-foreground">
                    Specialities
                  </span>
                  <span>{appointment?.therapist_specialities?.join(', ')}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-muted-foreground">Date</span>
                  <span>{new Date(appointment?.scheduled_start).toLocaleDateString()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-muted-foreground">Time</span>
                  <div>
                    <span className="mr-1">
                      {new Date(appointment?.scheduled_start).toLocaleTimeString([], {
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </span>
                    -
                    <span className="ml-1">
                      {new Date(appointment?.scheduled_end).toLocaleTimeString([], {
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-muted-foreground">Duration</span>
                  <span>{appointment?.slot?.duration} mins</span>
                </div>

                {/* COST BREAKDOWN */}
                <div className="pt-4 mt-4 border-t space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500 uppercase text-muted-foreground">
                      Session Fee
                    </span>
                    <span>${pricing.sessionFee}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500 uppercase text-muted-foreground">
                      Platform Fee
                    </span>
                    <span>${pricing.platformFee}</span>
                  </div>

                  <div className="flex justify-between font-semibold text-sm pt-2">
                    <span className="uppercase text-muted-foreground">Total</span>
                    <span>${total}</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 pt-3">
                  You will only be charged after confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="hidden md:flex justify-center">
            <div className="w-px bg-linear-to-b from-transparent via-gray-300 to-transparent" />
          </div>

          {/* RIGHT — PAYMENT METHODS */}
          <div className="space-y-4">
            {/* Payment Methods */}
            <div className="p-6 rounded-xl bg-white shadow-sm">
              <h3 className="font-bold text-base mb-4">Select Payment Method</h3>

              {paymentMethods.map((method) => {
                const isSelected = selectedMethod === method.id;

                return (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full p-4 rounded-2xl border transition my-3 cursor-pointer ${
                      isSelected ? 'border-primary bg-primary/10' : 'border-border'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-left">
                        <p className="font-semibold capitalize">
                          {method.brand} ending in {method.last4}
                        </p>

                        <p className="text-sm text-muted-foreground">
                          Expires {method.exp_month}/{method.exp_year}
                        </p>

                        {method.is_default && (
                          <span className="text-xs mt-2 inline-block px-2 py-1 rounded-full bg-primary/10 text-primary">
                            Default
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Show delete icon only for unselected methods */}
                        {!isSelected && (
                          <button
                            type="button"
                            onClick={(e) => openDeleteConfirm(method, e)}
                            className="p-2 rounded-full hover:bg-red-50 text-red-500 transition"
                            aria-label="Delete payment method"
                          >
                            <FaTrash className="w-4 h-4" />
                          </button>
                        )}

                        <Radio checked={isSelected} />
                      </div>
                    </div>
                  </div>
                );
              })}

              <Button
                variant="lavender"
                size="lg"
                onClick={() => navigate('/payments/add-Method')}
                className="w-full mt-3 rounded-full border"
              >
                + Add New Card
              </Button>
            </div>
          </div>
        </div>
        {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
        {/* CTA */}
        <Button
          onClick={handleContinueAndPay}
          variant="lavender"
          size="lg"
          className="w-full mt-8 rounded-fullfont-semibold shadow"
        >
          {payLoading ? 'Processing...' : 'Continue & Pay'}
        </Button>
      </motion.div>

      {/* Delete Confirmation Dialog */}
      {methodToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-foreground">Delete payment method?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              This will permanently remove{' '}
              <span className="font-semibold">
                {methodToDelete.brand} ending in {methodToDelete.last4}
              </span>
              .
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={closeDeleteConfirm} disabled={deleteLoading}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDeleteMethod} disabled={deleteLoading}>
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
