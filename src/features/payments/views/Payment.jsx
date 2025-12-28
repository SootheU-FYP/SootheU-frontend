import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const PaymentMethods = [
  { id: 'paypal', label: 'PayPal' },
  { id: 'google', label: 'Google Pay' },
  { id: 'apple', label: 'Apple Pay' },
];
export default function Payment() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('paypal');
  const Radio = ({ checked }) => (
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${checked ? 'border-[#310b5a]' : 'border-gray-300'}`}
    >
      {checked && <div className="w-2.5 h-2.5 rounded-full bg-[#310b5a]" />}
    </div>
  );
  return (
    <div className="min-h-screen bg-[#FFF3F3] p-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-[#310b5a] mb-1">Payments</h2>
        <p className="text-xs text-gray-500 mb-4">All transactions are secure & encrypted</p>

        <div className="space-y-3">
          {PaymentMethods.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`w-full p-4 rounded-xl border flex items-center justify-between transition
                ${
                  selected === id
                    ? 'border-[#310b5a] bg-[#310b5a]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <span className="font-medium">{label}</span>
              <Radio checked={selected === id} />
            </button>
          ))}

          <button
            onClick={() => navigate('/payments/add-Method')}
            className="w-full py-3 rounded-xl border-2 border-dashed text-[#310b5a] font-medium hover:bg-[#310b5a]/5"
          >
            + Add New Card
          </button>
        </div>

        <button
          onClick={() => navigate('/appointments/book/review')}
          className="w-full mt-6 py-3 rounded-full text-white font-semibold shadow"
          style={{ background: 'linear-gradient(90deg,#310b5a,#793eab)' }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
