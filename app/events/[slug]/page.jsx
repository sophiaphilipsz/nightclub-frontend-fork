import Link from "next/link";
import { GoArrowLeft } from "react-icons/go";
import PageHero from "@/components/shared/PageHero";
import EventDetail from "@/components/event-detail/EventDetail";
import CommentList from "@/components/event-detail/CommentList";
import CommentForm from "@/components/event-detail/CommentForm";

const EventDetailPage = async ({ params }) => {
  return <FetchEvent params={params} />;
};

async function FetchEvent({ params }) {
  const { slug } = await params;

let event;

try {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events/${slug}`
  );

  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  event = await response.json();
} catch {

  return (
    <p className="text-center py-20">
      Unable to load event details. Please try again later.
    </p>
  );
}

  return (
    <main>
      <PageHero pageTitle="EVENT DETAIL" />

      <div className="h-12 bg-[url('/assets/bg/pattern_small.jpg')] flex items-center lg:h-26">
        <Link
          href="/events"
          className="ml-6 text-sm flex items-center gap-1 hover:text-pink-500! transition-colors duration-300 lg:ml-32"
        >
          <GoArrowLeft size={16} />
          BACK TO EVENTS
        </Link>
      </div>

      <EventDetail event={event} />
      <CommentList eventId={event.id} />
      <CommentForm eventId={event.id} />
    </main>
  );
}

export default EventDetailPage;
