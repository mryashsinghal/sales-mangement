export default function StatsPanel({ stats }) {
  return (
    <div className="flex gap-4 mb-4">
      <div className="bg-white p-3 rounded shadow text-center w-40">
        <p className="text-gray-500 text-sm">Total Units Sold</p>
        <p className="text-lg font-bold">{stats.totalUnits}</p>
      </div>
      <div className="bg-white p-3 rounded shadow text-center w-40">
        <p className="text-gray-500 text-sm">Total Amount</p>
        <p className="text-lg font-bold">₹{stats.totalAmount}</p>
      </div>
      <div className="bg-white p-3 rounded shadow text-center w-auto">
        <p className="text-gray-500 text-sm">Total Discount</p>
        <p className="text-lg font-bold">₹{stats.totalDiscount}</p>
      </div>
    </div>
  );
}
