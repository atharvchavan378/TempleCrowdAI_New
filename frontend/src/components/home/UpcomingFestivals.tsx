/**
 * Upcoming Hindu Festivals (2026)
 */

import { motion } from "framer-motion";
import { FiCalendar } from "react-icons/fi";
import { Card } from "@/components/ui/Card";

interface Festival {
  name: string;
  date: string;
  description: string;
}

const FESTIVALS_2026: Festival[] = [
  {
    name: "Makar Sankranti",
    date: "2026-01-14",
    description: "Harvest festival celebrated across India.",
  },
  {
    name: "Maha Shivratri",
    date: "2026-02-15",
    description: "Night dedicated to Lord Shiva.",
  },
  {
    name: "Holi",
    date: "2026-03-04",
    description: "Festival of Colours.",
  },
  {
    name: "Ram Navami",
    date: "2026-03-27",
    description: "Birth anniversary of Lord Rama.",
  },
  {
    name: "Hanuman Jayanti",
    date: "2026-04-03",
    description: "Birth anniversary of Lord Hanuman.",
  },
  {
    name: "Raksha Bandhan",
    date: "2026-08-29",
    description: "Celebrating the bond between siblings.",
  },
  {
    name: "Krishna Janmashtami",
    date: "2026-09-05",
    description: "Birth anniversary of Lord Krishna.",
  },
  {
    name: "Ganesh Chaturthi",
    date: "2026-09-12",
    description: "Festival of Lord Ganesha.",
  },
  {
    name: "Sharad Navratri",
    date: "2026-10-12",
    description: "Nine nights dedicated to Goddess Durga.",
  },
  {
    name: "Dussehra",
    date: "2026-10-21",
    description: "Victory of good over evil.",
  },
  {
    name: "Diwali",
    date: "2026-11-08",
    description: "Festival of Lights.",
  },
];

export function UpcomingFestivals() {

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const displayFestivals = FESTIVALS_2026
    .filter((festival) => {
      const festivalDate = new Date(festival.date);
      festivalDate.setHours(0, 0, 0, 0);
      return festivalDate >= today;
    })
    .sort(
      (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime()
    )
    .slice(0, 4);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">

      <div className="mb-8 flex items-center gap-2">
        <FiCalendar className="text-primary-600" size={22} />
        <h2 className="font-display text-2xl font-bold">
          Upcoming Festivals
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {displayFestivals.map((festival, index) => {

          const date = new Date(festival.date);

          return (

            <motion.div
              key={festival.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >

              <Card className="p-5">

                <div className="mb-3">

                  <span className="text-xs font-semibold">
                    {date.toLocaleString("default", {
                      month: "short",
                    })}
                  </span>

                  <h3 className="text-2xl font-bold">
                    {date.getDate()}
                  </h3>

                </div>

                <h3 className="font-semibold">
                  {festival.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {festival.description}
                </p>

              </Card>

            </motion.div>

          );

        })}

      </div>

    </section>
  );
}