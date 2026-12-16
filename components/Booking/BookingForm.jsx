import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createReservation } from "@/app/booking/actions";
import { z } from "zod";
import { toast } from "sonner";
import AnimatedButton from "@/components/shared/events/AnimatedButton";

const reservationSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  guests: z.coerce.number().int().min(1, "Please enter at least 1 guest"),
  phone: z.string().trim().min(6, "Please enter a valid phone number"),
  table: z.coerce.number().int().min(1, "Please select a table"),
  date: z.string().min(1, "Please select an event"),
  eventId: z.number().int().positive(),
  comment: z.string().trim().optional(),
});

const BookingForm = ({
  selectedTable,
  setSelectedTable,
  events,
  selectedEvent,
  setSelectedEvent,
}) => {
  const event = events.find((event) => event.id === Number(selectedEvent));
  const router = useRouter();
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(
      reservationSchema.pick({
        name: true,
        email: true,
        guests: true,
        phone: true,
        comment: true,
      }),
    ),
  });

  async function handleSubmit(data) {
    if (!event) {
      toast.error("Please select an event");
      return;
    }

    const reservation = {
      ...data,
      table: selectedTable,
      date: event.date,
      eventId: event.id,
    };

    const result = reservationSchema.safeParse(reservation);

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    try {
      const response = await createReservation(result.data);

      if (response.success) {
        toast.success(response.message);
        setSelectedTable(null);
        router.refresh();
      } else {
        toast.error(response.message);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }
  return (
    <form
      onSubmit={handleFormSubmit(handleSubmit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-5 px-3"
    >
      <div className="flex flex-col gap-1">
        <input
          type="text"
          {...register("name")}
          placeholder="Your Name"
          required
          className=" border p-3  placeholder:text-white"
        />

        {errors.name && (
          <p className="text-pink-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <input
          type="email"
          {...register("email")}
          placeholder="Your Email"
          required
          className="border p-3 placeholder:text-white"
        />

        {errors.email && (
          <p className="text-pink-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      <select
        id="eventDate"
        name="eventDate"
        required
        className="border p-3  placeholder:text-white"
        value={selectedEvent}
        onChange={(e) => setSelectedEvent(e.target.value)}
      >
        <option value="">Pick a date</option>
        {events.map((event) => (
          <option key={event.id} value={event.id}>
            {event.title} -{" "}
            {new Date(event.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              timeZone: "Europe/Copenhagen",
            })}
            {" · "}
            {new Date(event.date).toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Europe/Copenhagen",
            })}
          </option>
        ))}
      </select>

      <div className="flex flex-col gap-1">
        <input
          type="number"
          {...register("guests")}
          placeholder="Number of Guests"
          min="1"
          required
          className="border p-3  placeholder:text-white"
        />

        {errors.guests && (
          <p className="text-pink-500 text-sm">{errors.guests.message}</p>
        )}
      </div>

      <input
        value={selectedTable ?? ""}
        type="number"
        name="table"
        placeholder="Table Number"
        required
        readOnly
        className="border p-3 placeholder:text-white"
      />

      <div className="flex flex-col gap-1">
        <input
          type="tel"
          {...register("phone")}
          placeholder="Your Contact Number"
          required
          className="border p-3  placeholder:text-white"
        />

        {errors.phone && (
          <p className="text-pink-500 text-sm">{errors.phone.message}</p>
        )}
      </div>

      <textarea
        {...register("comment")}
        placeholder="Your Comment"
        aria-label="Your Comment"
        rows={8}
        className="border p-3 min-h-40 placeholder:text-white md:col-span-2"
      />
      {errors.comment && (
        <p className="text-sm text-pink-500">{errors.comment.message}</p>
      )}

      <div className="md:col-span-2 flex justify-end">
        <AnimatedButton className="w-45 mx-auto lg:mr-0 lg:mt-30">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 text-white disabled:opacity-50 hover:text-pink-500! transition-colors"
          >
            {isSubmitting ? "RESERVING..." : "RESERVE"}
          </button>
        </AnimatedButton>
      </div>
    </form>
  );
};

export default BookingForm;
