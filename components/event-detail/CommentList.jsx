const CommentList = ({ eventId }) => {
  return <FetchComments eventId={eventId} />;
};

const FetchComments = async ({ eventId }) => {
  let comments;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/comments?eventId=${eventId}`,
    );
    if (!response.ok) {
      throw new Error("Could not get comments");
    }
    comments = await response.json();
  } catch (error) {
    return <p>Could not get comments </p>;
  }

  return (
    <section className="px-6 pt-12 lg:px-[12.5%]">
      <h2 className="mb-7 lg:mb-14">{comments.length} COMMENTS</h2>
      {comments.length === 0 && <p>No comments have been posted yet.</p>}

      {comments.map((comment) => (
        <article key={comment.id} className="mb-8 lg:max-w-[1000px]">
          <h3 className="inline text-(length:--font-size-event-meta) font-(--font-weight-medium)">
            {comment.name}
          </h3>{" "}
          -{" "}
          <span className="text-pink-500 font-(--font-weight-medium)">
            Posted{" "}
            {new Date(comment.date)
              .toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
              .toLowerCase()}
          </span>
          <p className="text-gray-400 mt-4">{comment.content}</p>
        </article>
      ))}
    </section>
  );
};

export default CommentList;
