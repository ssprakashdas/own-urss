import { FaShieldAlt, FaMapMarkedAlt, FaClock, FaUserCheck } from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt className="text-4xl text-blue-600" />,
    title: "Verified Drivers",
    description: "All drivers are verified for your safety.",
  },
  {
    icon: <FaMapMarkedAlt className="text-4xl text-blue-600" />,
    title: "Live Tracking",
    description: "Track your driver in real time.",
  },
  {
    icon: <FaClock className="text-4xl text-blue-600" />,
    title: "24×7 Service",
    description: "Book a driver anytime you need.",
  },
  {
    icon: <FaUserCheck className="text-4xl text-blue-600" />,
    title: "Professional Drivers",
    description: "Experienced and courteous drivers.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Why Choose Own Urs?
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              {feature.icon}
              <h3 className="mt-6 text-xl font-semibold">
                {feature.title}
              </h3>
              <p className="mt-3 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}