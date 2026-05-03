type Props = {
  open: boolean;
  onClose: () => void;
};

export default function PremiumModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl text-center space-y-4 w-80">
        <h2 className="font-bold text-lg">Premium Content 🚀</h2>

        <p className="text-sm text-gray-500">
          Upgrade to access premium templates
        </p>

        <button className="bg-black text-white py-2 px-4 rounded">
          Upgrade Now
        </button>

        <button
          onClick={onClose}
          className="w-full border py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}