import PageHero from "@/components/shared/PageHero";
import Image from "next/image";
import BookingClient from "@/components/Booking/BookingClient";

export default async function BookingPage({ searchParams }) {
  const { eventId } = await searchParams;
  let events;
  let reservations;

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error("Couldnt find events");
    }

    events = await response.json();

    const reservationsResponse = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/reservations`,
      { cache: "no-store" },
    );

    if (!reservationsResponse.ok) {
      throw new Error("Could not fetch reservations");
    }

    reservations = await reservationsResponse.json();
  } catch {
    return (
      <main>
        <PageHero pageTitle="BOOK TABLE" />

        <p className="text-center py-12">
          We couldn't load the booking information. Please try again later.
        </p>
      </main>
    );
  }

  return (
    <main>
      <PageHero pageTitle="BOOK TABLE" />
      <BookingClient
        events={events}
        reservations={reservations}
        initialEventId={eventId}
      />
    </main>
  );
}
