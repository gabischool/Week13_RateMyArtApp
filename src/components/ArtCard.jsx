// ===========================================================================
// YOUR JOB: build one artwork card.
// It receives a single artwork through props.
//
// The artwork looks like this:
//   { title, artist, image, medium, description, rating }
//
// Style it with Tailwind so the gallery looks good.
// ===========================================================================

export default function ArtCard({ art }) {
  // TODO: read the fields you need out of `art`.

  return (
    <div className="w-full max-w-[350px] h-fit rounded-2xl bg-white pb-4">
      {/* TODO 1: show the IMAGE (art.image).
          - Give it a fixed height and use object-cover so it isn't stretched. */}
      <img
        src={art.image}
        alt={art.title}
        className="w-full object-cover rounded-t-2xl h-60"
      />

      {/* TODO 2: show the TITLE and the ARTIST (e.g. "by Vincent van Gogh"). */}
      <div className="px-6">
        <div className="flex justify-between items-top gap-3 mt-6">
          <div>
            <h1 className="text-xl font-bold text-gray-950 flex-wrap">
              {art.title}
            </h1>
            <p className="mt-0 text-sm font-normal text-gray-800">
              <span className="font-normal text-gray-400">by</span> {art.artist}
            </p>
          </div>

          <div>
            {/* TODO 3: show the MEDIUM as a small coloured badge / pill. */}
            <div className="bg-violet-100 py-1 px-4 rounded-full text-violet-800 font-medium block">
              {art.medium}
            </div>
          </div>
        </div>

        {/* TODO 4: show the DESCRIPTION. */}
        <p className="mt-4 text-md text-gray-500">{art.description}</p>

        {/* TODO 5: show the RATING as 1–5 stars (★), filled up to the rating. */}
        <div className="w-full flex justify-between border-t-[1px] mt-6 pt-2">
          <div className="text-yellow-400 text-lg">
            {"★".repeat(art.rating)}
            {"☆".repeat(5 - art.rating)}
          </div>
          <span className="text-sm font-medium text-gray-500">
            {art.rating}/5
          </span>
        </div>
      </div>
    </div>
  );
}
