export default function AddPaymentMethod({ onAdd }) {
  return (
    <div className="min-h-screen bg-[#FFF3F3] p-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-[#310b5a] mb-4">Add Payment Method</h2>

        <div
          className="rounded-xl p-4 text-white mb-6 shadow"
          style={{ background: 'linear-gradient(135deg,#310b5a,#793eab)' }}
        >
          <div className="tracking-widest text-lg">•••• •••• •••• 4679</div>
          <div className="flex justify-between mt-6 text-xs opacity-80">
            <span>Andrew Ainsley</span>
            <span>09/26</span>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <label className="font-medium text-[#310b5a]">Card Holder Name</label>
          <input className="w-full p-3 rounded-xl border" placeholder="Card Holder Name" />
          <label className="font-medium text-[#310b5a]">Card Number</label>
          <input className="w-full p-3 rounded-xl border" placeholder="Card Number" />
          <div className="flex gap-3">
            <div>
              <label className="font-medium text-[#310b5a]">Expiry Date</label>
              <input className="flex-1 p-3 rounded-xl border" placeholder="MM / YY" />
            </div>
            <div>
              <label className="font-medium text-[#310b5a]">Security Code</label>
              <input className="w-24 p-3 rounded-xl border" placeholder="CVV" />
            </div>
          </div>
        </div>

        <button
          onClick={onAdd}
          className="w-full mt-6 py-3 rounded-full text-white font-semibold shadow"
          style={{ background: 'linear-gradient(90deg,#310b5a,#793eab)' }}
        >
          Save Card
        </button>
      </div>
    </div>
  );
}
