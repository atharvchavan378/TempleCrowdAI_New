/**
 * Contact section on the landing page with a client-side validated
 * contact form (submission is a placeholder toast since no backend
 * contact endpoint exists).
 */

import { useForm } from "react-hook-form";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { emailPattern } from "@/utils/validators";
import { toast } from "@/utils/toast";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit = async (_values: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.success("Thanks for reaching out! Our team will get back to you soon.");
    reset();
  };

  return (
    <section id="contact" className="bg-gray-50 dark:bg-gray-950/50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Get In Touch
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500 dark:text-gray-400">
            Questions about registering your temple or partnering with us? Reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-1">
            <Card className="flex items-center gap-3 p-4">
              <FiMail className="text-primary-600" size={18} />
              <span className="text-sm text-gray-700 dark:text-gray-300">support@templecrowdai.com</span>
            </Card>
            <Card className="flex items-center gap-3 p-4">
              <FiPhone className="text-primary-600" size={18} />
              <span className="text-sm text-gray-700 dark:text-gray-300">+91 1800-123-4567</span>
            </Card>
            <Card className="flex items-center gap-3 p-4">
              <FiMapPin className="text-primary-600" size={18} />
              <span className="text-sm text-gray-700 dark:text-gray-300">Mumbai, Maharashtra, India</span>
            </Card>
          </div>

          <Card className="p-6 lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Your Name"
                  error={errors.name?.message}
                  {...register("name", { required: "Name is required" })}
                />
                <Input
                  label="Email"
                  type="email"
                  error={errors.email?.message}
                  {...register("email", { required: "Email is required", pattern: emailPattern })}
                />
              </div>
              <TextArea
                label="Message"
                rows={4}
                error={errors.message?.message}
                {...register("message", { required: "Please enter a message" })}
              />
              <Button type="submit" isLoading={isSubmitting}>
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
