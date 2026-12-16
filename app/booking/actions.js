"use server";

import { z } from "zod";

const reservationSchema = z.object({
  name: z.string().trim().min(2),
  email: z.email(),
  guests: z.coerce.number().int().min(1),
  phone: z.string().trim().min(6),
  table: z.coerce.number().int().min(1),
  date: z.string().min(1),
  eventId: z.number().int().positive(),
  comment: z.string().trim().optional(),
});

export async function createReservation(reservation) {
  const result = reservationSchema.safeParse(reservation);

  if (!result.success) {
    return {
      success: false,
      message: "Please check your booking details",
    };
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/reservations`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...result.data,
          table: String(result.data.table),
          guests: String(result.data.guests),
        }),
      },
    );

    if (!response.ok) {
      const errorData = await response.json();

      return {
        success: false,
        message:
          errorData.error?.details?.[0]?.message ||
          "We couldn't complete your reservation. Please try again.",
      };
    }

    return {
      success: true,
      message: "Your table has been reserved!",
    };
  } catch {
    return {
      success: false,
      message: "Unable to connect. Please try again later.",
    };
  }
}
