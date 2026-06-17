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
const [artworks, setArtworks] = useState([])
  // TODO 2: when the app first loads, call getArtworks() and save the result
  //         into your state. (Hint: useEffect that runs once.)
  useEffect(() => {
    getArtworks().then((data) => {
      setArtworks(data)
    })
    .catch((error) => {console.log(error)})
  }, [])

  // TODO 3: write a function that takes a new artwork and adds it to the
  //         FRONT of the list, so it shows up first in the gallery.
  const addArtwork = (newArtwork) => {
    setArtworks((prevArtworks) => [newArtwork, ...prevArtworks])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TODO 4: build a HEADER.
          - Show the app name ("Rate My Art") and a short tagline.
          - Make it stand out: a coloured bar, white text, centered. */}
      <header className="bg-purple-600 text-white text-center py-6">
        <h1 className="text-3xl font-bold">Rate My Art</h1>
        <p className="text-lg mt-2">🎨Share your thoughts on the world of art</p>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* TODO 5: render <AddArtForm /> and pass your "add" function from TODO 3
            down to it as a prop. */}
        <div className=" p-6 rounded-lg shadow-sm-md-10">
        <AddArtForm onAdded={addArtwork} />
        </div>
        {/* TODO 6: render the GALLERY.
            - A small heading (e.g. "The Gallery") and the number of pieces.
            - A responsive grid of <ArtCard /> components.
            - Map over your artworks; give each <ArtCard /> a unique `key`
              and pass the artwork down as a prop. */}
        <section className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">
            The Gallery ({artworks.length} pieces)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {artworks.map((artwork) => (
              <ArtCard
                key={artwork.id || artwork.title}
                art={artwork} />
            ))}
          </div>
          </section>
        </div>
      </main>
    </div>
  
  )
}

