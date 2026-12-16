"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { newsletterSchema } from "../../schemas/newsletterSchema";
import AnimatedButton from "@/components/shared/AnimatedButton";

export default function Newsletter() {
  const {
    register,
    reset,
    handleSubmit: handleFormSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newsletterSchema),
  });

  /* Håndtering af submit */
  async function handleSubmit(data) {
    const email = data.email;

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/newsletters`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );

      /* Feedback baseret på API'ets svar */
      if (response.ok) {
        toast.success(
          "You're on the list! Stay tuned for the latest nightclub news.",
        );
        reset();
      } else if (response.status === 409) {
        toast.error(
          "This email address is already subscribed to our newsletter.",
        );
      } else if (response.status === 400) {
        toast.error("Please enter a valid email address.");
      } else {
        toast.error(
          "Unable to complete your subscription. Please try again later.",
        );
      }
    } catch {
      toast.error(
        "Unable to connect. Please try again later.",
      );
    }
  }

  return (
    <section className="py-10 px-6 text-center bg-(--color-black) font-(--font-weight-medium)">
      <h2 className="uppercase text-(length:--font-size-event-meta) lg:text-(length:--font-size-nav)">
        Want The Latest Night Club News
      </h2>
      <p className="mt-6 max-w-60 mx-auto font-(--font-weight-medium) lg:text-(length:--font-size-body) lg:max-w-none">
        Subscribe to our newsletter and never miss an
        <span className="text-(--color-pink-500)">
          {" "}
          Event
        </span>
      </p>

      {/* Email */}
      <form
        className="flex flex-col items-center gap-5 mt-10 lg:flex-row lg:max-w-3xl lg:mx-auto"
        onSubmit={handleFormSubmit(handleSubmit)}
        noValidate
      >
        <input
          type="email"
          {...register("email")}
          aria-label="Email address"
          placeholder="Enter Your Email"
          required
          className="w-full border-b-2 p-3 placeholder:text-(--color-white)"
        />
        {errors.email && (
          <p className="text-(--color-pink-500) text-sm">
            {errors.email.message}
          </p>
        )}
        {/* Subscribe */}
        <AnimatedButton>
          <button
            type="submit"
            disabled={isSubmitting}
            className="uppercase py-3 px-8 disabled:opacity-50 hover:text-pink-500! transition-colors"
          >
            {isSubmitting ? "Subscribing..." : "Subscribe"}
          </button>
        </AnimatedButton>
      </form>
    </section>
  );
}
