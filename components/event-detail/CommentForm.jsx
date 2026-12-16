"use client";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postComment } from "@/actions/actions";
import { initialComment, commentZod } from "@/schemas/commentSchema";
import AnimatedButton from "@/components/shared/AnimatedButton";

const CommentForm = ({ eventId }) => {
  
const {
  register,
  handleSubmit,
  reset,
  setError,
  formState: { errors, isSubmitting },
} = useForm({
  resolver: zodResolver(commentZod),
  defaultValues: initialComment,
});

async function onSubmit(data) {
  try {
    const result = await postComment({ ...data, eventId });

    if (result.success) {
      toast.success(result.message);
      reset();
    } else if (result.message) {
      toast.error(result.message);
    }

    if (result.fieldErrors) {
      Object.entries(result.fieldErrors).forEach(([field, messages]) => {
        setError(field, { message: messages[0] });
      });
    }
  } catch {
    toast.error("Something went wrong. Please try again.");
  }
}
  return (
    <section className="px-6 pt-4 pb-13 lg:px-[12.5%] lg:pb-24 ">
      <h2 className="mb-7 lg:mb-14">LEAVE A COMMENT</h2>

      <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-6">

        <div>
          <input
            type="text"
            {...register("name")}
            placeholder="Your Name"
            className="w-full border p-3 h-14 placeholder:text-white lg:h-22 lg:px-6"
          />
          {errors.name && (
            <p className="text-pink-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <input
            type="email"
            {...register("email")}
            placeholder="Your Email"
            className="w-full border p-3 h-14 placeholder:text-white lg:h-22 lg:px-6"
          />
          {errors.email && (
            <p className="text-pink-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="lg:col-span-2">
          <textarea
            {...register("content")}
            placeholder="Your Comment"
            className="w-full border p-3 h-92 placeholder:text-white lg:px-6 lg:py-8"
          />
          {errors.content && (
            <p className="text-pink-500 mt-1">{errors.content.message}</p>
          )}
        </div>

        <div className="mt-2 w-45 self-end lg:col-span-2 lg:justify-self-end">
          <AnimatedButton>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full h-[61px] items-center justify-center transition-colors duration-300 hover:!text-pink-500"
            >
              {isSubmitting ? "sending..." : "SUBMIT"}
            </button>
          </AnimatedButton>
        </div>
      </form>
    </section>
  );
};

export default CommentForm;
