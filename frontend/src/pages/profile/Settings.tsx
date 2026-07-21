/**
 * Settings page: change password and appearance (dark/light mode)
 * preferences.
 */

import { useForm } from "react-hook-form";
import { FiLock, FiMoon, FiSun } from "react-icons/fi";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { userService } from "@/services/userService";
import { useTheme } from "@/hooks/useTheme";
import { validatePasswordStrength } from "@/utils/validators";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";
import type { ChangePasswordPayload } from "@/types/auth";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordPayload>();

  const onSubmit = async (values: ChangePasswordPayload) => {
    try {
      await userService.changePassword(values);
      toast.success("Password changed successfully");
      reset();
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-10 space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your account preferences</p>
      </div>

      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Appearance</h3>
        <div className="flex gap-3">
          <button
            onClick={() => setTheme("light")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border p-4 text-sm font-medium transition-colors ${
              theme === "light"
                ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/10"
                : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
            }`}
          >
            <FiSun size={16} /> Light
          </button>
          <button
            onClick={() => setTheme("dark")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border p-4 text-sm font-medium transition-colors ${
              theme === "dark"
                ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400"
                : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
            }`}
          >
            <FiMoon size={16} /> Dark
          </button>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">Change Password</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            leftIcon={<FiLock size={16} />}
            error={errors.current_password?.message}
            {...register("current_password", { required: "Current password is required" })}
          />
          <Input
            label="New Password"
            type="password"
            leftIcon={<FiLock size={16} />}
            error={errors.new_password?.message}
            {...register("new_password", {
              required: "New password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
              validate: validatePasswordStrength,
            })}
          />
          <Button type="submit" isLoading={isSubmitting}>
            Update Password
          </Button>
        </form>
      </Card>
    </div>
  );
}
