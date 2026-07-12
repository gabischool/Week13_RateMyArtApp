import { useState, useEffect } from "react";
import AddArtForm from "./components/AddArtForm";
import ArtCard from "./components/ArtCard";
import { getArtworks } from "./api/dummyjson";

// ===========================================================================
// YOUR JOB: build the App.
// It holds the list of artworks and shows the header, the form, and the grid.
// Work through the TODOs below. Style everything with Tailwind.
// ===========================================================================

export default function App() {
  // TODO 1: create a piece of state to hold the artworks (start with an empty array).
  const [artworks, setArtworks] = useState([]);

  // TODO 2: when the app first loads, call getArtworks() and save the result
  //         into your state. (Hint: useEffect that runs once.)
  useEffect(() => {
    const fetchArtWorks = async () => {
      const data = await getArtworks();
      setArtworks(data);
    };
    fetchArtWorks();
  }, []);
  // TODO 3: write a function that takes a new artwork and adds it to the
  //         FRONT of the list, so it shows up first in the gallery.
  const handleArtWork = (newArtWork) => {
    setArtworks((prev) => [newArtWork, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* TODO 4: build a HEADER.
          - Show the app name ("Rate My Art") and a short tagline.
          - Make it stand out: a coloured bar, white text, centered. */}
      <header className="w-full bg-violet-600 py-12">
        <h1 className="text-center text-white text-6xl font-bold">
          🎨Rate My Art
        </h1>
        <p className="text-center text-white text-2xl mt-4">
          A community gallery. Share your work, browse the wall, and admire the
          ratings.
        </p>
      </header>

      <main className="mx-auto max-w-6xl py-10 flex justify-between gap-12">
        {/* TODO 5: render <AddArtForm /> and pass your "add" function from TODO 3
            down to it as a prop. */}
        <AddArtForm onAdded={handleArtWork} />

        {/* TODO 6: render the GALLERY.
            - A small heading (e.g. "The Gallery") and the number of pieces.
            - A responsive grid of <ArtCard /> components.
            - Map over your artworks; give each <ArtCard /> a unique `key`
              and pass the artwork down as a prop. */}
        <div>
          <div className="w-full flex justify-between mb-4">
            <h3 className="text-2xl font-bold">The Gallery</h3>
            <span className="text-gray-500 text-lg">
              {artworks.length} pieces
            </span>
          </div>
          <div className="w-fit grid grid-cols-2 gap-x-8 gap-y-6">
            {artworks.map((art) => (
              <ArtCard key={art.id} art={art} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
