/**
 * Signup page: registers a new user with a selectable role, then
 * redirects to login.
 */

import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FiLock, FiMail, FiPhone, FiUser } from "react-icons/fi";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { authService } from "@/services/authService";
import { emailPattern, phonePattern, validatePasswordStrength } from "@/utils/validators";
import { extractErrorMessage } from "@/api/axiosClient";
import { toast } from "@/utils/toast";
import type { SignupPayload } from "@/types/auth";

export default function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupPayload>({ defaultValues: { role: "visitor" } });

  const onSubmit = async (values: SignupPayload) => {
    try {
      await authService.signup(values);
      toast.success("Account created successfully! Please log in.");
      navigate("/login");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
        Create your account
      </h1>
      <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
        Join TempleCrowdAI as a visitor or temple owner
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Input
          label="Full Name"
          placeholder="Ravi Kumar"
          leftIcon={<FiUser size={16} />}
          error={errors.full_name?.message}
          {...register("full_name", { required: "Full name is required", minLength: 2 })}
        />
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          leftIcon={<FiMail size={16} />}
          error={errors.email?.message}
          {...register("email", { required: "Email is required", pattern: emailPattern })}
        />
        <Input
          label="Phone"
          placeholder="+919876543210"
          leftIcon={<FiPhone size={16} />}
          error={errors.phone?.message}
          {...register("phone", { required: "Phone number is required", pattern: phonePattern })}
        />
        <Input
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          leftIcon={<FiLock size={16} />}
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "Password must be at least 8 characters" },
            validate: validatePasswordStrength,
          })}
        />
        <Select
          label="I am a"
          options={[
            { value: "visitor", label: "Visitor" },
            { value: "temple_owner", label: "Temple Owner" },
          ]}
          {...register("role", { required: true })}
        />

        <Button type="submit" fullWidth size="lg" isLoading={isSubmitting}>
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
          Log in
        </Link>
      </p>
    </div>
  );
}
