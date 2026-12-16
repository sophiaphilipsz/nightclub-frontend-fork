"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/contactSchema";
import { createContactMessage } from "@/app/contact/actions";
import AnimatedButton from "@/components/shared/events/AnimatedButton";
import { toast } from "sonner";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data) {
    const result = await createContactMessage(data);

    if (result.success) {
      toast.success(result.message);
      reset();
    } else {
      toast.error(result.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto flex w-full max-w-[704px] flex-col gap-4 px-6 py-10 md:gap-6 md:py-16"
    >
      <input
        {...register("name")}
        type="text"
        placeholder="Your Name"
        aria-label="Your Name"
        className="w-full border border-white bg-transparent px-3 py-3 text-white placeholder:text-white"
      />
      {errors.name && (
        <p className="text-sm text-pink-500">{errors.name.message}</p>
      )}

      <input
        {...register("email")}
        type="email"
        placeholder="Your Email"
        aria-label="Your Email"
        className="w-full border border-white bg-transparent px-3 py-3 text-white placeholder:text-white"
      />
      {errors.email && (
        <p className="text-sm text-pink-500">{errors.email.message}</p>
      )}

      <textarea
        {...register("content")}
        placeholder="Your Comment"
        aria-label="Your Comment"
        rows={8}
        className="w-full border border-white bg-transparent p-3 text-white placeholder:text-white"
      />
      {errors.content && (
        <p className="text-sm text-pink-500">{errors.content.message}</p>
      )}

      <div className="flex justify-end md:-mt-4">
        <AnimatedButton className="w-32">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 text-center text-white disabled:opacity-50 hover:text-pink-500! transition-colors"
          >
            {isSubmitting ? "SENDING..." : "SEND"}
          </button>
        </AnimatedButton>
      </div>
    </form>
  );
}
