import { useState, useEffect } from 'react'
import AddArtForm from './components/AddArtForm'
import ArtCard from './components/ArtCard'
import { getArtworks } from './api/dummyjson'

// ===========================================================================
// YOUR JOB: build the App.
// It holds the list of artworks and shows the header, the form, and the grid.
// Work through the TODOs below. Style everything with Tailwind.
// ===========================================================================

export default function App() {
  // TODO 1: create a piece of state to hold the artworks (start with an empty array).

  // TODO 2: when the app first loads, call getArtworks() and save the result
  //         into your state. (Hint: useEffect that runs once.)

  // TODO 3: write a function that takes a new artwork and adds it to the
  //         FRONT of the list, so it shows up first in the gallery.

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TODO 4: build a HEADER.
          - Show the app name ("Rate My Art") and a short tagline.
          - Make it stand out: a coloured bar, white text, centered. */}

      <main className="mx-auto max-w-6xl px-4 py-10">
        {/* TODO 5: render <AddArtForm /> and pass your "add" function from TODO 3
            down to it as a prop. */}

        {/* TODO 6: render the GALLERY.
            - A small heading (e.g. "The Gallery") and the number of pieces.
            - A responsive grid of <ArtCard /> components.
            - Map over your artworks; give each <ArtCard /> a unique `key`
              and pass the artwork down as a prop. */}
      </main>
    </div>
  )
}
