/**
 * Reset Password page: completes a password reset using a token
 * (pre-filled from the query string when arriving via the forgot
 * password flow).
 */

import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FiKey, FiLock } from "react-icons/fi";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authService } from "@/services/authService";
import { validatePasswordStrength } from "@/utils/validators";
import { extractErrorMessage } from "@/api/axiosClient";
import { toast } from "@/utils/toast";
import type { ResetPasswordPayload } from "@/types/auth";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tokenFromQuery = searchParams.get("token") ?? "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordPayload>({ defaultValues: { token: tokenFromQuery } });

  const onSubmit = async (values: ResetPasswordPayload) => {
    try {
      await authService.resetPassword(values);
      toast.success("Password reset successfully! Please log in.");
      navigate("/login");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Reset password</h1>
      <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
        Enter your reset token and choose a new password.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input
          label="Reset Token"
          placeholder="Paste your reset token"
          leftIcon={<FiKey size={16} />}
          error={errors.token?.message}
          {...register("token", { required: "Reset token is required" })}
        />
        <Input
          label="New Password"
          type="password"
          placeholder="At least 8 characters"
          leftIcon={<FiLock size={16} />}
          error={errors.new_password?.message}
          {...register("new_password", {
            required: "New password is required",
            minLength: { value: 8, message: "Password must be at least 8 characters" },
            validate: validatePasswordStrength,
          })}
        />
        <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
          Reset Password
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
          Back to login
        </Link>
      </p>
    </div>
  );
}
