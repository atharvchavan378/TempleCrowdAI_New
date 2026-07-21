/**
 * Testimonials section with sample visitor/temple-owner feedback.
 * Names and avatars are illustrative placeholders for the demo.
 */

import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { Card } from "@/components/ui/Card";

const TESTIMONIALS = [
  {
    name: "Anjali Deshmukh",
    role: "Visitor, Pune",
    quote:
      "The crowd prediction feature saved us hours of waiting. We timed our visit perfectly for the morning aarti.",
    rating: 5,
  },
  {
    name: "Suresh Iyer",
    role: "Temple Trustee, Chennai",
    quote:
      "Managing our temple's profile, gallery, and visitor stats has never been this simple. The dashboard is excellent.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Visitor, Kochi",
    quote:
      "I found three temples near my hometown I never knew existed. The recommendations were spot on.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 text-center">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          What People Are Saying
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {TESTIMONIALS.map((testimonial, index) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <Card className="h-full p-6" glass>
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} size={14} className={i < testimonial.rating ? "fill-amber-400" : "text-gray-300"} />
                ))}
              </div>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-400">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
