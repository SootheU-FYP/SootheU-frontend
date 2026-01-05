import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
import { useState } from 'react';
export default function AddPaymentMethod() {
  const [method, setMethod] = useState('Card');
  const navigate = useNavigate();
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
        <h2 className="text-xl font-bold mb-6">Add Payment Method</h2>

        {/* FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={`${method === 'Card' ? 'lavender' : 'outline'}`}
                className="w-1/2 rounded-lg"
                onClick={() => setMethod('Card')}
              >
                Card
              </Button>
              <Button
                variant={`${method === 'Bank' ? 'lavender' : 'outline'}`}
                className="w-1/2 rounded-lg"
                onClick={() => setMethod('Bank')}
              >
                Bank
              </Button>
            </div>
            <div>
              <label className="font-medium text-base">Card Holder Name</label>
              <input
                className="w-full p-3 border-b border-b-primary bg-transparent focus:bg-primary/10 focus:rounded-2xl focus:outline-primary/30 mt-1"
                placeholder="Card Holder Name"
              />
            </div>
            <div>
              <label className="font-medium text-base">Card Number</label>
              <input
                className="w-full p-3 border-b border-b-primary bg-transparent focus:bg-primary/10 focus:rounded-2xl focus:outline-primary/30 mt-1"
                placeholder="Card Number"
              />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="font-medium text-base">Expiry Date</label>
                <input
                  type="text"
                  className="w-full p-3 border-b border-b-primary bg-transparent focus:bg-primary/10 focus:rounded-2xl focus:outline-primary/30 mt-1"
                  placeholder="MM / YY"
                />
              </div>
              <div className="w-32">
                <label className="font-medium text-base">Security Code</label>
                <input
                  className="w-full p-3 border-b border-b-primary bg-transparent focus:bg-primary/10 focus:rounded-2xl focus:outline-primary/30 mt-1"
                  placeholder="CVV"
                />
              </div>
            </div>
            <div>
              <label className="font-medium text-base">ZIP / Postal Code</label>
              <input
                className="w-full p-3 border-b border-b-primary bg-transparent focus:bg-primary/10 focus:rounded-2xl focus:outline-primary/30 mt-1"
                placeholder="ZIP / Postal Code"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <img src="/paymentMethod3.png" className="sm:h-[400px]" />
          </div>
        </div>

        {/* SAVE BUTTON */}
        <Button
          variant="lavender"
          size="lg"
          onClick={() => navigate(-1)}
          className="w-full mt-5 rounded-full text-white font-semibold shadow-lg"
        >
          Save Card
        </Button>
      </motion.div>
    </PageLayout>
  );
}
