export default function Table({ rows }) {
  return (
    <table className="w-full bg-white rounded shadow">
      <thead className="bg-gray-100 text-left">
        <tr>
          <th className="p-2">Customer Name</th>
          <th className="p-2">Phone</th>
          <th className="p-2">Gender</th>
          <th className="p-2">Age</th>
          <th className="p-2">Product</th>
          <th className="p-2">Qty</th>
          <th className="p-2">Date</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b hover:bg-gray-50">
            <td className="p-2">{r.customer_name}</td>
            <td className="p-2">{r.phone_number}</td>
            <td className="p-2">{r.gender}</td>
            <td className="p-2">{r.age}</td>
            <td className="p-2">{r.product_category}</td>
            <td className="p-2">{r.quantity}</td>
            <td className="p-2">{r.date?.split("T")[0]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
