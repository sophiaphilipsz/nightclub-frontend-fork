import Link from "next/link";
import Image from "next/image";
import AnimatedButton from "../shared/AnimatedButton";

const EventList = ({ currentPage }) => {
  return <FetchEvents currentPage={currentPage} />;
};

const FetchEvents = async ({ currentPage }) => {
  let events;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/events?_page=${currentPage}&_limit=3`,
    );
    if (!response.ok) {
      throw new Error("Could not get events");
    }
    events = await response.json();
  } catch (error) {
    return <p>Could not get events</p>;
  }

  return events.map((event) => (
    <article key={event.id} className="group lg:flex lg:even:flex-row-reverse">
      <Image
        src={`${process.env.NEXT_PUBLIC_API_URL}${event.asset.url}`}
        alt={event.asset.alt}
        width={event.asset.width}
        height={event.asset.height}
        className="w-full aspect-video object-cover lg:w-1/2 object-top"
      />
      <div className="px-6 pt-9 lg:flex lg:flex-col lg:w-1/2 lg:pl-9 lg:pr-[12.5%] lg:group-even:pl-[12.5%] lg:group-even:pr-9">
        <h2 className="uppercase">{event.title}</h2>
        <p className="uppercase my-2 font-(--font-weight-medium)">
  <span className="text-pink-500">
    {new Date(event.date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    })}
    {" · "}
    {new Date(event.date).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    })}
    {" | "}
  </span>
  {event.location}
</p>

        <p className="text-gray-400 mb-8">{event.description}</p>

        <div className="w-45 mx-auto mb-20 lg:mt-16 lg:mb-26 lg:mr-0">
          <AnimatedButton>
            <Link
              href={`/events/${event.slug}`}
              className="flex w-full items-center justify-center py-3 uppercase text-white transition-colors duration-300 hover:text-pink-500"
            >
              Read More
            </Link>
          </AnimatedButton>
        </div>
      </div>
    </article>
  ));
};

export default EventList;
