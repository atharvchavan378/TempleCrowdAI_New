/**
 * Forgot Password page: requests a reset token for the given email.
 *
 * Since no email delivery service is configured in this environment,
 * the backend returns the reset token directly and this page links
 * straight to the reset page with it pre-filled (clearly a dev-mode
 * convenience — production would email the link instead).
 */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FiMail } from "react-icons/fi";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authService } from "@/services/authService";
import { emailPattern } from "@/utils/validators";
import { extractErrorMessage } from "@/api/axiosClient";
import { toast } from "@/utils/toast";
import type { ForgotPasswordPayload } from "@/types/auth";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [isSent, setIsSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordPayload>();

  const onSubmit = async (values: ForgotPasswordPayload) => {
    try {
      const { reset_token } = await authService.forgotPassword(values);
      setIsSent(true);
      toast.success("Reset token generated");
      setTimeout(() => {
        navigate(`/reset-password?token=${encodeURIComponent(reset_token)}`);
      }, 1200);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
        Forgot your password?
      </h1>
      <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
        Enter your email and we&apos;ll help you reset it.
      </p>

      {isSent ? (
        <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
          Reset token generated. Redirecting you to the reset page...
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            leftIcon={<FiMail size={16} />}
            error={errors.email?.message}
            {...register("email", { required: "Email is required", pattern: emailPattern })}
          />
          <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
            Send Reset Link
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Remembered your password?{" "}
        <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
          Log in
        </Link>
      </p>
    </div>
  );
}
