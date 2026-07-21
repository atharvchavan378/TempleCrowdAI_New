/**
 * Landing page hero section with headline, search bar, and animated
 * background accents.
 */

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary-200/40 dark:bg-primary-500/10 blur-3xl" />
      <div className="absolute -right-24 top-32 h-96 w-96 rounded-full bg-accent-200/40 dark:bg-accent-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-gray-800/70 px-4 py-1.5 text-xs font-semibold text-primary-700 dark:text-primary-400 backdrop-blur-sm shadow-sm"
        >
          ✨ AI-Powered Temple Discovery &amp; Crowd Intelligence
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto max-w-3xl font-display text-4xl font-bold leading-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl"
        >
          Discover Temples. <span className="text-primary-600">Predict Crowds.</span> Plan Better
          Visits.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-base text-gray-600 dark:text-gray-400 sm:text-lg"
        >
          TempleCrowdAI helps you find temples near you, predicts crowd and parking levels using
          AI, and helps temple trusts manage everything in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-8 max-w-xl"
        >
          <SearchBar
            size="lg"
            placeholder="Search by temple name, city, or state..."
            onSearch={(value) => {
              if (value.trim()) navigate(`/temples?keyword=${encodeURIComponent(value)}`);
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button size="lg" onClick={() => navigate("/temples")}>
            Explore Temples
            <FiArrowRight size={16} />
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate("/temples/register")}>
            Register Your Temple
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
