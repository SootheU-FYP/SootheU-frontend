import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

export default function AddPaymentMethod() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#FFF3F3] flex justify-center items-start p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl p-8 shadow-lg">
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)}>
            <FaCircleArrowLeft className="w-8 h-8 text-[#310b5a] hover:scale-110 transition" />
          </button>
          <div>
            <h2 className="text-2xl font-semibold text-[#310b5a]">Payments</h2>
            <p className="text-xs text-gray-500">All transactions are secure & encrypted</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold text-[#310b5a] mb-6">Add Payment Method</h2>

        {/* FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="font-medium text-[#310b5a]">Card Holder Name</label>
              <input
                className="w-full p-3 border-b border-b-gray-400 focus:rounded-2xl focus:outline-gray-300 mt-1"
                placeholder="Card Holder Name"
              />
            </div>
            <div>
              <label className="font-medium text-[#310b5a]">Card Number</label>
              <input
                className="w-full p-3 border-b border-b-gray-400 focus:rounded-2xl focus:outline-gray-300 mt-1"
                placeholder="Card Number"
              />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="font-medium text-[#310b5a]">Expiry Date</label>
                <input
                  type="text"
                  className="w-full p-3 border-b border-b-gray-400 focus:rounded-2xl focus:outline-gray-300 mt-1"
                  placeholder="MM / YY"
                />
              </div>
              <div className="w-32">
                <label className="font-medium text-[#310b5a]">Security Code</label>
                <input
                  className="w-full p-3 border-b border-b-gray-400 focus:rounded-2xl focus:outline-gray-300 mt-1"
                  placeholder="CVV"
                />
              </div>
            </div>
            <div>
              <label className="font-medium text-[#310b5a]">ZIP / Postal Code</label>
              <input
                className="w-full p-3 border-b border-b-gray-400 focus:rounded-2xl focus:outline-gray-300 mt-1"
                placeholder="ZIP / Postal Code"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <img src="/paymentMethod.png" className="sm:h-[400px]" />
          </div>
        </div>

        {/* SAVE BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="w-full mt-8 py-3 rounded-full text-white font-semibold shadow-lg"
          style={{ background: 'linear-gradient(90deg,#310b5a,#793eab)' }}
        >
          Save Card
        </button>
      </div>
    </div>
  );
}
