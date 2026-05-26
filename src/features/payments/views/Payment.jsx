import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaCircleArrowLeft } from 'react-icons/fa6';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
/* -------------------- DATA OBJECTS -------------------- */

const appointmentDetails = {
  therapist: 'Dr. Jenny Watson',
  Specialist: 'Immunologist',
  date: 'Dec 23, 2024',
  time: '10:00 AM – 10:30 AM',
  duration: '30 mins',
};

const pricing = {
  sessionFee: 20,
  platformFee: 0,
};

const validPromoCodes = {
  SAVE10: 10, // flat $10 off
  FIRST5: 5,
};

const paymentMethods = [{ id: 'stripe', label: 'Stripe' }];

/* -------------------- COMPONENT -------------------- */

export default function Payment() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const [selectedMethod, setSelectedMethod] = useState('stripe');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  const subtotal = pricing.sessionFee + pricing.platformFee;
  const total = Math.max(subtotal - discount, 0);

  const applyPromo = () => {
    const code = promoCode.toUpperCase().trim();
    if (validPromoCodes[code]) {
      setDiscount(validPromoCodes[code]);
      setPromoError('');
    } else {
      setDiscount(0);
      setPromoError('Invalid promo code');
    }
  };

  const Radio = ({ checked }) => (
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        checked ? 'border-primary' : 'border-gray-300'
      }`}
    >
      {checked && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
    </div>
  );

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
                {Object.entries(appointmentDetails).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-500 text-xs uppercase text-muted-foreground">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className="font-medium text-[#310b5a]">{value}</span>
                  </div>
                ))}

                {/* COST BREAKDOWN */}
                <div className="pt-4 mt-4 border-t space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500 uppercase text-muted-foreground">
                      Session Fee
                    </span>
                    <span>${pricing.sessionFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500 uppercase text-muted-foreground">
                      Platform Fee
                    </span>
                    <span>${pricing.platformFee.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="uppercase text-muted-foreground">Promo Discount</span>
                      <span>- ${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-semibold text-sm pt-2">
                    <span className="uppercase text-muted-foreground">Total</span>
                    <span>${total.toFixed(2)}</span>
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

          {/* RIGHT — PAYMENT METHODS + PROMO */}
          <div className="space-y-4">
            {/* Promo Code */}
            <div className="p-5 rounded-xl bg-white shadow-sm">
              <h4 className="font-bold text-base mb-2">Apply Promo Code</h4>

              <div className="flex gap-2">
                <input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 p-3 border-b border-b-gray-400 focus:outline-none text-sm w-[50%]"
                />
                <Button
                  variant="lavender"
                  size="lg"
                  onClick={applyPromo}
                  className="px-5 rounded-full text-white text-sm font-medium"
                >
                  Apply
                </Button>
              </div>

              {promoError && <p className="text-xs text-red-500 mt-2">{promoError}</p>}
            </div>

            {/* Payment Methods */}
            <div className="p-6 rounded-xl bg-white shadow-sm">
              <h3 className="font-bold text-base mb-4">Select Payment Method</h3>

              {paymentMethods.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setSelectedMethod(id)}
                  className={`w-full p-4 rounded-xl border flex items-center justify-between transition my-2
                  ${
                    selectedMethod === id
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="font-medium">{label}</span>
                  <Radio checked={selectedMethod === id} />
                </button>
              ))}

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

        {/* CTA */}
        <Button
          onClick={() => navigate(`/appointments/${appointmentId}/book/review`)}
          variant="lavender"
          size="lg"
          className="w-full mt-8 rounded-fullfont-semibold shadow"
        >
          Continue
        </Button>
      </motion.div>
    </PageLayout>
  );
}
