export default function WalletCard({ title, subtitle, icon }) {
  return (
    <div className="bg-white p-5 rounded-xl border shadow hover:shadow-lg transition cursor-pointer">
      <div className="text-4xl mb-2">{icon}</div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-600 text-sm">{subtitle}</p>
    </div>
  );
}
