/**
 * Full temple registration/edit form covering every field defined on
 * the backend Temple model, organized into logical sections.
 */

import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MapPicker } from "@/components/common/MapPicker";
import { INDIAN_STATES, TEMPLE_TYPE_LABELS } from "@/config/constants";
import { emailPattern, phonePattern, pincodePattern } from "@/utils/validators";
import type { TempleFormValues } from "@/types/temple";

interface TempleFormProps {
  defaultValues?: Partial<TempleFormValues>;
  onSubmit: (values: TempleFormValues) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}

const facilityFields: Array<{ name: keyof TempleFormValues; label: string }> = [
  { name: "parking", label: "Parking" },
  { name: "washroom", label: "Washroom" },
  { name: "wheelchair", label: "Wheelchair Access" },
  { name: "medical_room", label: "Medical Room" },
  { name: "atm", label: "ATM" },
  { name: "drinking_water", label: "Drinking Water" },
  { name: "cloak_room", label: "Cloak Room" },
  { name: "prasad_counter", label: "Prasad Counter" },
];

export function TempleForm({
  defaultValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Register Temple",
}: TempleFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TempleFormValues>({
    defaultValues: {
      country: "India",
      temple_type: "other",
      parking: false,
      washroom: false,
      wheelchair: false,
      medical_room: false,
      atm: false,
      drinking_water: false,
      cloak_room: false,
      prasad_counter: false,
      ...defaultValues,
    },
  });

  const latitude = watch("latitude");
  const longitude = watch("longitude");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Temple Name"
            placeholder="e.g. Shree Siddhivinayak Mandir"
            error={errors.temple_name?.message}
            {...register("temple_name", { required: "Temple name is required" })}
          />
          <Select
            label="Temple Type"
            options={Object.entries(TEMPLE_TYPE_LABELS).map(([value, label]) => ({
              value,
              label,
            }))}
            error={errors.temple_type?.message}
            {...register("temple_type", { required: "Temple type is required" })}
          />
          <Input
            label="Established Year"
            type="number"
            placeholder="e.g. 1801"
            error={errors.established_year?.message}
            {...register("established_year", { valueAsNumber: true })}
          />
          <Input
            label="Founder"
            placeholder="Founder's name"
            error={errors.founder?.message}
            {...register("founder")}
          />
          <Input
            label="Main Deity"
            placeholder="e.g. Lord Shiva"
            {...register("main_deity")}
          />
          <Input
            label="Sub Deity"
            placeholder="e.g. Nandi"
            {...register("sub_deity")}
          />
          <Input
            label="Temple Category"
            placeholder="Ancient / Jyotirlinga / Shakti Peeth / Village Temple"
            {...register("temple_category")}
          />
          <Input
            label="Temple Ownership"
            placeholder="Government / Private Trust / Village Trust"
            {...register("ownership")}
          />
        </div>
        <div className="mt-4">
          <TextArea
            label="Description"
            placeholder="A brief description of the temple"
            error={errors.description?.message}
            {...register("description")}
          />
        </div>
        <div className="mt-4">
          <TextArea
            label="Temple Story"
            placeholder="The history and legend behind the temple"
            rows={6}
            error={errors.temple_story?.message}
            {...register("temple_story")}
          />
        </div>
      </Card>

      {/* Location */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Location</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input label="Country" error={errors.country?.message} {...register("country", { required: true })} />
          <Select
            label="State"
            placeholder="Select state"
            options={INDIAN_STATES.map((state) => ({ value: state, label: state }))}
            error={errors.state?.message}
            {...register("state", { required: "State is required" })}
          />
          <Input
            label="District"
            error={errors.district?.message}
            {...register("district", { required: "District is required" })}
          />
          <Input
            label="Taluka / Tehsil"
            placeholder="Taluka"
            {...register("taluka")}
          />
          <Input
            label="Village"
            placeholder="Village"
            {...register("village")}
          />
          <Input
            label="Area / Locality"
            placeholder="Area"
            {...register("area")}
          />
          <Input
            label="City"
            error={errors.city?.message}
            {...register("city", { required: "City is required" })}
          />
          <Input
            label="Pincode"
            error={errors.pincode?.message}
            {...register("pincode", { required: "Pincode is required", pattern: pincodePattern })}
          />
          <Input
            label="Nearest Landmark"
            placeholder="Landmark"
            {...register("landmark")}
          />
        </div>
        <div className="mt-4">
          <TextArea
            label="Full Address"
            error={errors.address?.message}
            {...register("address", { required: "Address is required" })}
          />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="hidden"
            {...register("latitude", {
              required: "Pick a location on the map",
              valueAsNumber: true,
            })}
          />
          <input
            type="hidden"
            {...register("longitude", {
              required: "Pick a location on the map",
              valueAsNumber: true,
            })}
          />
        </div>
        <p className="mb-2 mt-4 text-xs text-gray-500 dark:text-gray-400">
          Click on the map or drag the marker to set the exact temple location.
        </p>
        <MapPicker
          latitude={latitude || 20.5937}
          longitude={longitude || 78.9629}
          onChange={(lat, lng) => {
            setValue("latitude", lat, { shouldValidate: true });
            setValue("longitude", lng, { shouldValidate: true });
          }}
        />
      </Card>

      {/* Contact */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Contact &amp; Social</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            label="Mobile"
            placeholder="+91XXXXXXXXXX"
            error={errors.mobile?.message}
            {...register("mobile", { required: "Mobile number is required", pattern: phonePattern })}
          />
          <Input
            label="WhatsApp Number"
            placeholder="+91XXXXXXXXXX"
            {...register("whatsapp")}
          />
          <Input
            label="Alternate Mobile"
            error={errors.alternate_mobile?.message}
            {...register("alternate_mobile", { pattern: phonePattern })}
          />
          <Input
            label="Email"
            type="email"
            error={errors.email?.message}
            {...register("email", { pattern: emailPattern })}
          />
          <Input label="Website" placeholder="https://..." {...register("website")} />
          <Input
            label="X (Twitter)"
            placeholder="https://x.com/..."
            {...register("twitter")}
          />
          <Input label="Facebook" placeholder="https://facebook.com/..." {...register("facebook")} />
          <Input label="Instagram" placeholder="https://instagram.com/..." {...register("instagram")} />
          <Input label="YouTube" placeholder="https://youtube.com/..." {...register("youtube")} />
        </div>
      </Card>

      {/* Timings */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Timings</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input label="Opening Time" type="time" {...register("opening_time")} />
          <Input label="Closing Time" type="time" {...register("closing_time")} />
          <Input label="Morning Aarti" type="time" {...register("morning_aarti")} />
          <Input label="Afternoon Aarti" type="time" {...register("afternoon_aarti")} />
          <Input label="Evening Aarti" type="time" {...register("evening_aarti")} />
          <Input label="Night Aarti" type="time" {...register("night_aarti")} />
        </div>
      </Card>

      {/* Facilities */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Facilities</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {facilityFields.map((facility) => (
            <label
              key={facility.name}
              className="flex items-center gap-2.5 rounded-xl border border-gray-200 dark:border-gray-700 px-3.5 py-2.5 text-sm text-gray-700 dark:text-gray-300 cursor-pointer"
            >
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                {...register(facility.name as keyof TempleFormValues)}
              />
              {facility.label}
            </label>
          ))}
        </div>
      </Card>

      {/* Trust & Legal */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">
          Trust &amp; Legal Information
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Trust Name" {...register("trust_name")} />
          <Input label="Trust Registration Number" {...register("trust_registration_number")} />
        </div>
      </Card>

      {/* Emergency */}
      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">
          Emergency Information
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            label="Emergency Contact"
            error={errors.emergency_contact?.message}
            {...register("emergency_contact", { pattern: phonePattern })}
          />
          <Input label="Nearest Hospital" {...register("nearest_hospital")} />
          <Input label="Police Station" {...register("police_station")} />
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="submit" isLoading={isSubmitting} size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}