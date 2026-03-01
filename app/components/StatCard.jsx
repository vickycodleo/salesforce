export default function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <h3 className="text-sm text-gray-500">{title}</h3>
      <p className="text-2xl font-bold text-[#032D60] mt-2">{value}</p>
    </div>
  );
}