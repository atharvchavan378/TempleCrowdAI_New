/**
 * Centered split layout for authentication pages (login, signup,
 * forgot/reset password), with a decorative side panel.
 */

import { Link, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-primary-600 to-accent-600 p-10 text-white lg:flex">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 font-display font-bold">
            T
          </span>
          <span className="font-display text-xl font-bold">TempleCrowdAI</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <h2 className="font-display text-3xl font-bold leading-snug">
            Discover temples, predict crowds, and plan your perfect visit.
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/80">
            Join thousands of visitors and temple trusts already using TempleCrowdAI to manage
            and discover sacred places across India.
          </p>
        </motion.div>

        <p className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} TempleCrowdAI. All rights reserved.
        </p>
      </div>

      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white font-display font-bold">
              T
            </span>
            <span className="font-display text-lg font-bold text-gray-900 dark:text-white">
              TempleCrowdAI
            </span>
          </Link>
          <ThemeToggle />
        </div>
        <div className="mx-auto w-full max-w-sm">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
