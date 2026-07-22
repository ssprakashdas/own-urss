import { FaUsers, FaCarSide, FaMapMarkerAlt, FaHeadset } from "react-icons/fa";

const stats = [
  { icon: <FaUsers />, value: "25K+", label: "Happy Customers" },
  { icon: <FaCarSide />, value: "2K+", label: "Verified Drivers" },
  { icon: <FaMapMarkerAlt />, value: "100+", label: "Cities" },
  { icon: <FaHeadset />, value: "24×7", label: "Support" },
];

export default function Stats() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-3 flex justify-center text-3xl text-blue-600">
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{item.value}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}