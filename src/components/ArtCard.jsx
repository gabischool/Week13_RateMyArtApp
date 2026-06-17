
import React from "react";
import { addArtwork } from "../api/dummyjson";


// ===========================================================================
// YOUR JOB: build one artwork card.
// It receives a single artwork through props.
// The artwork looks like this:
//   { title, artist, image, medium, description, rating }
//
// Style it with Tailwind so the gallery looks good.
// ===========================================================================


export default function ArtCard({ art }) {
  // TODO: read the fields you need out of `art`.
  const { title, artist, image, medium, description, rating } = art;


  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden  ">
      {/* TODO 1: show the IMAGE (art.image).
          - Give it a fixed height and use object-cover so it isn't stretched. */}
      <img
        src={image}
        alt={`${title} by ${artist}`}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
      {/* TODO 2: show the TITLE and the ARTIST (e.g. "by Vincent van Gogh"). */}
      <h3 className="text-xl font-bold mt-4">{title}</h3>
      <p className="text-gray-600">by {artist}</p>

      {/* TODO 3: show the MEDIUM as a small coloured badge / pill. */}
      <span className="inline-block bg-purple-200 text-purple-800 text-xs font-semibold px-2 py-1 rounded-full mt-2">
        {medium}
      </span>

      {/* TODO 4: show the DESCRIPTION. */}
      <p className="text-gray-700 mt-2">{description}</p>

      {/* TODO 5: show the RATING as 1–5 stars (★), filled up to the rating. */}
      <div className="flex items-center mt-2">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`text-xl ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
          
        </div>
      </div>
    </div>
  )
}
