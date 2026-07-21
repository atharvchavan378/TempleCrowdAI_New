/**
 * Profile page: view and update the authenticated user's basic info.
 */

import { useForm } from "react-hook-form";
import { FiPhone, FiUser } from "react-icons/fi";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAuth } from "@/hooks/useAuth";
import { userService } from "@/services/userService";
import { phonePattern } from "@/utils/validators";
import { formatDate } from "@/utils/formatters";
import { USER_ROLE_LABELS } from "@/config/constants";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";
import type { UpdateProfilePayload } from "@/types/auth";

export default function Profile() {
  const { user, refetchUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateProfilePayload>({
    defaultValues: { full_name: user?.full_name, phone: user?.phone },
  });

  const onSubmit = async (values: UpdateProfilePayload) => {
    try {
      await userService.updateMe(values);
      await refetchUser();
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your personal information</p>

      <Card className="mt-8 p-6">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-700 dark:bg-primary-500/15 dark:text-primary-400">
            {user?.full_name.charAt(0)}
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900 dark:text-gray-100">{user?.full_name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <Badge variant="info">{user ? USER_ROLE_LABELS[user.role] : ""}</Badge>
              <span className="text-xs text-gray-400">Joined {formatDate(user?.created_at)}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            leftIcon={<FiUser size={16} />}
            error={errors.full_name?.message}
            {...register("full_name", { minLength: { value: 2, message: "Too short" } })}
          />
          <Input
            label="Phone"
            leftIcon={<FiPhone size={16} />}
            error={errors.phone?.message}
            {...register("phone", { pattern: phonePattern })}
          />
          <Input label="Email" value={user?.email ?? ""} disabled />
          <Button type="submit" isLoading={isSubmitting}>
            Save Changes
          </Button>
        </form>
      </Card>
    </div>
  );
}
