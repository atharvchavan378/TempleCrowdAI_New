/**
 * Platform features showcase section for the landing page.
 */

import { motion } from "framer-motion";
import { FiCpu, FiMapPin, FiShield, FiTruck, FiUsers, FiBarChart2 } from "react-icons/fi";
import { Card } from "@/components/ui/Card";

const FEATURES = [
  {
    icon: <FiCpu size={22} />,
    title: "AI Crowd Prediction",
    description: "Know before you go — predicted footfall powered by historical visit patterns.",
  },
  {
    icon: <FiTruck size={22} />,
    title: "Parking Intelligence",
    description: "Real-time and predictive parking availability for every registered temple.",
  },
  {
    icon: <FiMapPin size={22} />,
    title: "Precise Location & Directions",
    description: "Interactive maps with turn-by-turn directions to every temple.",
  },
  {
    icon: <FiShield size={22} />,
    title: "Verified Listings",
    description: "Every temple is reviewed and approved by our admin team before going live.",
  },
  {
    icon: <FiUsers size={22} />,
    title: "Role-Based Access",
    description: "Separate, tailored experiences for admins, temple owners, and visitors.",
  },
  {
    icon: <FiBarChart2 size={22} />,
    title: "Rich Analytics",
    description: "Temple owners get visitor, crowd, and engagement analytics in one dashboard.",
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-gray-50 dark:bg-gray-950/50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Everything You Need, In One Platform
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500 dark:text-gray-400">
            Built for visitors, temple trusts, and administrators alike.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full p-6" hoverLift>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400">
                  {feature.icon}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
