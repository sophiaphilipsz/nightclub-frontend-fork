import Link from "next/link";
import Image from "next/image";
import AnimatedButton from "@/components/shared/AnimatedButton";

const EventDetail = ({ event }) => {
  return (
    <section className="lg:px-[12.5%] lg:grid lg:grid-cols-[3fr_2fr] lg:gap-12">
      <Image
        loading="eager"
        src={`${process.env.NEXT_PUBLIC_API_URL}${event.heroAsset.url}`}
        alt={event.heroAsset.alt}
        width={event.heroAsset.width}
        height={event.heroAsset.height}
        className="lg:w-full object-cover lg:aspect-[4/3]"
      />
      <div className="px-6 pt-9 lg:row-span-2 lg:p-0 ">
        <h2 className="uppercase">{event.title}</h2>

        <p className="my-2 uppercase font-(--font-weight-medium)">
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
          DOORS OPEN AT{" "}
          {new Date(event.doorsOpen).toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        <p className="text-gray-400 mb-8">{event.excerpt}</p>

        <section className="mb-8">
          <h3 className="mb-4 text-(length:--font-size-event-meta) font-(--font-weight-medium)">
            EVENT DETAILS
          </h3>
          <div className="grid grid-cols-2 gap-4 ">
            <p>
              <span className="block text-pink-500 text-base">LOCATION</span>
              {event.location}
            </p>
            <p>
              <span className="block text-pink-500 text-base">CATEGORY</span>
              {event.category}
            </p>
            <p>
              <span className="block text-pink-500 text-base">AGE LIMIT</span>
              {event.ageLimit}
            </p>
            <p>
              <span className="block text-pink-500 text-base">PRICE</span>{" "}
              {event.price}
            </p>
          </div>
        </section>

        <div className="mt-8 mb-12 w-45">
          <AnimatedButton>
            <Link
              href={`/booking?eventId=${event.id}`}
              className="flex h-[61px] items-center justify-center transition-colors duration-300 hover:!text-pink-500"
            >
              BOOK TABLE
            </Link>
          </AnimatedButton>
        </div>

        <h3 className="mb-4 text-(length:--font-size-event-meta) font-medium">
          LINEUP
        </h3>

        <ul className="flex flex-wrap gap-2 mb-8">
          {event.lineup.map((artist) => (
            <li
              key={artist}
              className="after:content-['•'] after:text-pink-500 after:ml-2 last:after:hidden"
            >
              {artist}
            </li>
          ))}
        </ul>

        <h3 className="mb-4 text-(length:--font-size-event-meta) font-medium">
          SCHEDULE
        </h3>
        <ul className="space-y-2 mb-8">
          {event.schedule.map((item) => (
            <li key={item.time}>
              <span className="text-pink-500 mr-2">{item.time}</span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <section className="px-6 lg:px-0">
        <h3 className="mb-4 text-(length:--font-size-event-meta) font-medium">
          ABOUT THE EVENT
        </h3>
        <p className="text-gray-400 whitespace-pre-line">{event.content}</p>
      </section>
    </section>
  );
};

export default EventDetail;
