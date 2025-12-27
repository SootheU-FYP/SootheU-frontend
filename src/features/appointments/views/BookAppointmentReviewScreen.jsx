export default function BookAppointmentReviewScreen({ onConfirm }) {
  return (
    <div className="min-h-screen bg-[#FFF3F3] p-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-[#310b5a] mb-4">Review & Confirm</h2>

        <div className="p-4 rounded-xl bg-[#FFF3F3] mb-4">
          <div className="font-medium text-[#310b5a]">Dr. Jenny Watson</div>
          <div className="text-xs text-[#793eab]">Immunologist</div>
          <div className="text-xs text-gray-400">Christ Hospital, London</div>
        </div>

        <div className="border rounded-xl p-4 text-sm mb-4 space-y-2">
          <div className="flex justify-between">
            <span>Date</span>
            <span>Dec 23, 2024</span>
          </div>
          <div className="flex justify-between">
            <span>Time</span>
            <span>10:00 AM</span>
          </div>
          <div className="flex justify-between">
            <span>Session</span>
            <span>30 mins</span>
          </div>
        </div>

        <div className="border rounded-xl p-4 mb-4">
          <div className="flex justify-between text-sm">
            <span>Total</span>
            <span className="font-semibold text-[#310b5a]">$20</span>
          </div>
        </div>

        <button
          onClick={onConfirm}
          className="w-full py-3 rounded-full text-white font-semibold shadow"
          style={{ background: 'linear-gradient(90deg,#310b5a,#793eab)' }}
        >
          Confirm & Pay
        </button>
      </div>
    </div>
  );
}
