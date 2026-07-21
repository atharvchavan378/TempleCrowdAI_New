/**
 * Collapsible filter panel used on the temple search/listing page,
 * covering state, city, temple type, facilities, and status.
 */

import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { INDIAN_STATES, TEMPLE_STATUS_LABELS, TEMPLE_TYPE_LABELS } from "@/config/constants";
import type { TempleSearchParams } from "@/types/temple";

interface FilterPanelProps {
  filters: TempleSearchParams;
  onChange: (filters: TempleSearchParams) => void;
  onReset: () => void;
}

export function FilterPanel({ filters, onChange, onReset }: FilterPanelProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Select
        label="Temple Type"
        placeholder="All types"
        value={filters.temple_type ?? ""}
        onChange={(e) =>
          onChange({ ...filters, temple_type: (e.target.value || undefined) as never })
        }
        options={Object.entries(TEMPLE_TYPE_LABELS).map(([value, label]) => ({ value, label }))}
      />
      <Select
        label="State"
        placeholder="All states"
        value={filters.state ?? ""}
        onChange={(e) => onChange({ ...filters, state: e.target.value || undefined })}
        options={INDIAN_STATES.map((state) => ({ value: state, label: state }))}
      />
      <Select
        label="Status"
        placeholder="Any status"
        value={filters.status ?? ""}
        onChange={(e) =>
          onChange({ ...filters, status: (e.target.value || undefined) as never })
        }
        options={Object.entries(TEMPLE_STATUS_LABELS).map(([value, label]) => ({ value, label }))}
      />
      <Select
        label="Parking Available"
        placeholder="Any"
        value={filters.parking === undefined ? "" : String(filters.parking)}
        onChange={(e) =>
          onChange({
            ...filters,
            parking: e.target.value === "" ? undefined : e.target.value === "true",
          })
        }
        options={[
          { value: "true", label: "Yes" },
          { value: "false", label: "No" },
        ]}
      />
      <div className="sm:col-span-2 lg:col-span-4">
        <Button variant="outline" size="sm" onClick={onReset}>
          Clear Filters
        </Button>
      </div>
    </div>
  );
}
