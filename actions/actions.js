"use server";
import { commentZod } from "@/schemas/commentSchema";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// Indsende kommentar med server action

export const postComment = async (data) => {
  const { eventId } = data;

  try {
    const { name, content } = commentZod.parse(data);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/comments`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId: Number(eventId),
          name,
          content,
          date: new Date().toISOString(),
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    revalidatePath("/events/[slug]", "page");

    return {
      success: true,
      message: "Your comment has been submitted!",
      fieldErrors: {},
    };
  } catch (error) {

    console.log(error.message);

    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "",
        fieldErrors: z.flattenError(error).fieldErrors,
      };
    }

    return {
      success: false,
      message: "Error, could not post comment",
      fieldErrors: {},
    };
  }
};
