import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  ShieldCheck,
  Star,
} from "lucide-react";

import heroImage from "@/assets/images/hero.svg";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <div className="mx-auto grid min-h-[85vh] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            🚗 Trusted by Thousands Across India
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
            Your Trusted{" "}
            <span className="text-blue-600">
              Driver
            </span>{" "}
            Partner
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Book verified professional drivers for local rides,
            outstation trips, airport transfers, and special occasions.
            Safe, reliable, and hassle-free.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Book a Driver
            </Link>

            <Link
              to="/register"
              className="rounded-xl border border-slate-300 bg-white px-8 py-4 font-semibold transition hover:bg-slate-100"
            >
              Become a Driver
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            <div className="flex items-center gap-2">
              <Users className="text-blue-600" />
              <span className="font-medium">25K+ Customers</span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="text-green-600" />
              <span className="font-medium">Verified Drivers</span>
            </div>

            <div className="flex items-center gap-2">
              <Star className="fill-yellow-400 text-yellow-400" />
              <span className="font-medium">4.9 Rating</span>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <img
            src={heroImage}
            alt="Driver illustration"
            className="w-full max-w-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}