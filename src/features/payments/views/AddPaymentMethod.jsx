import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { addPaymentMethod, createSetupIntent } from '../controllers/Payment.controller';

export default function AddPaymentMethod() {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [method, setMethod] = useState('Card');
  const [cardHolderName, setCardHolderName] = useState('');
  const [setDefault, setSetDefault] = useState(true);
  const [loading, setLoading] = useState(false);
  const [cardError, setCardError] = useState('');
  const [submitError, setSubmitError] = useState('');

  const cardElementOptions = useMemo(
    () => ({
      hidePostalCode: false,
      style: {
        base: {
          color: '#310b5a',
          fontSize: '16px',
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
          fontSmoothing: 'antialiased',
          '::placeholder': {
            color: '#9ca3af',
          },
        },
        invalid: {
          color: '#dc2626',
        },
      },
    }),
    []
  );

  const handleSaveCard = async () => {
    try {
      setLoading(true);
      setCardError('');
      setSubmitError('');

      if (!stripe || !elements) {
        setSubmitError('Stripe is still loading. Please try again.');
        return;
      }

      if (!cardHolderName.trim()) {
        setSubmitError('Card holder name is required.');
        return;
      }

      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        setSubmitError('Card input is not ready yet.');
        return;
      }

      // 1) Ask backend for a SetupIntent client secret
      const { client_secret } = await createSetupIntent();

      // 2) Confirm the SetupIntent with Stripe
      const result = await stripe.confirmCardSetup(client_secret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: cardHolderName.trim(),
          },
        },
      });

      if (result.error) {
        setCardError(result.error.message || 'Failed to save card.');
        return;
      }

      const paymentMethodId = result.setupIntent?.payment_method;

      if (!paymentMethodId) {
        setSubmitError('Stripe did not return a payment method id.');
        return;
      }

      // 3) Save the Stripe payment method id in your backend
      await addPaymentMethod({
        stripe_payment_method_id: paymentMethodId,
        set_default: setDefault,
      });

      navigate(-1);
    } catch (err) {
      setSubmitError(
        err?.response?.data?.detail ||
          err?.response?.data?.error ||
          'Failed to save payment method.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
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
        <h2 className="text-xl font-bold mb-6">Add Payment Method</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={`${method === 'Card' ? 'lavender' : 'outline'}`}
                className="w-1/2 rounded-lg"
                onClick={() => setMethod('Card')}
                type="button"
              >
                Card
              </Button>
            </div>

            <div>
              <label className="font-medium text-base">Card Holder Name</label>
              <input
                className="w-full p-3 border-b border-b-primary bg-transparent focus:bg-primary/10 focus:rounded-2xl focus:outline-primary/30 mt-1"
                placeholder="Card Holder Name"
                value={cardHolderName}
                onChange={(e) => setCardHolderName(e.target.value)}
              />
            </div>

            <div>
              <label className="font-medium text-base">Card Details</label>
              <div className="w-full p-4 mt-1 rounded-2xl border border-border bg-background/70 focus-within:border-primary focus-within:bg-primary/5 transition">
                <CardElement
                  options={cardElementOptions}
                  onChange={(event) => {
                    setCardError(event.error ? event.error.message : '');
                  }}
                />
              </div>
              {cardError && <p className="mt-2 text-sm text-red-600">{cardError}</p>}
            </div>

            <label className="flex items-center gap-3 text-sm mt-2">
              <input
                type="checkbox"
                checked={setDefault}
                onChange={(e) => setSetDefault(e.target.checked)}
                className="accent-[hsl(var(--primary))]"
              />
              Set as default payment method
            </label>

            {submitError && <p className="text-sm text-red-600">{submitError}</p>}
          </div>

          <div className="space-y-4">
            <img src="/paymentMethod.png" alt="Payment method" className="sm:h-[400px] md:ml-10" />
          </div>
        </div>

        <Button
          variant="lavender"
          size="lg"
          onClick={handleSaveCard}
          disabled={loading || !stripe || !elements}
          className="w-full mt-5 rounded-full text-white font-semibold shadow-lg"
        >
          {loading ? 'Saving Card...' : 'Save Card'}
        </Button>
      </motion.div>
    </PageLayout>
  );
}
