/**
 * Nearby essentials panel (hospital, police station, emergency contact)
 * sourced directly from the temple's own emergency-info fields. Hotel
 * and paid-parking discovery would require a Places API integration;
 * the panel is structured so that can be dropped in without changing
 * the surrounding layout.
 */

import { FiPhoneCall, FiShield, FiActivity, FiTruck } from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import type { Temple } from "@/types/temple";

interface NearbyPlacesProps {
  temple: Temple;
}

export function NearbyPlaces({ temple }: NearbyPlacesProps) {
  const items = [
    {
      icon: <FiActivity size={18} />,
      label: "Nearest Hospital",
      value: temple.nearest_hospital || "Not specified by temple management",
    },
    {
      icon: <FiShield size={18} />,
      label: "Police Station",
      value: temple.police_station || "Not specified by temple management",
    },
    {
      icon: <FiPhoneCall size={18} />,
      label: "Emergency Contact",
      value: temple.emergency_contact || "Not specified by temple management",
    },
    {
      icon: <FiTruck size={18} />,
      label: "Parking Availability",
      value: temple.parking ? "Available on-site" : "Not available on-site",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <Card key={item.label} className="flex items-start gap-3 p-4">
          <span className="mt-0.5 text-primary-500">{item.icon}</span>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.label}</p>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.value}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
