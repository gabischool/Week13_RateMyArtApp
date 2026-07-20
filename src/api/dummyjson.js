// ===========================================================================
// THIS FILE IS PROVIDED FOR YOU — you do not need to change it.
//
// It gives you two functions to use in your components:
//   • getArtworks()      -> returns the starter list of artworks (a Promise)
//   • addArtwork(form)   -> sends a new artwork to the API, returns the saved art
// ===========================================================================

const WIKI = "https://upload.wikimedia.org/wikipedia/commons/thumb";

// The starter gallery — famous public-domain artworks.
const ARTWORKS = [
  {
    id: 1,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    medium: "Oil",
    rating: 5,
    description: "A swirling night sky over a quiet village, painted in 1889.",
    image: `${WIKI}/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/960px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg`,
  },
  {
    id: 2,
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    medium: "Oil",
    rating: 5,
    description: "Vermeer’s luminous “Dutch Mona Lisa”, around 1665.",
    image: `${WIKI}/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/960px-1665_Girl_with_a_Pearl_Earring.jpg`,
  },
  {
    id: 3,
    title: "The Kiss",
    artist: "Gustav Klimt",
    medium: "Gold leaf",
    rating: 5,
    description: "A shimmering embrace wrapped in gold, 1907–1908.",
    image: `${WIKI}/f/f3/Gustav_Klimt_016.jpg/960px-Gustav_Klimt_016.jpg`,
  },
  {
    id: 4,
    title: "The Great Wave off Kanagawa",
    artist: "Katsushika Hokusai",
    medium: "Woodblock",
    rating: 5,
    description: "The iconic Japanese wave print, around 1831.",
    image: `${WIKI}/a/a5/Tsunami_by_hokusai_19th_century.jpg/960px-Tsunami_by_hokusai_19th_century.jpg`,
  },
  {
    id: 6,
    title: "A Sunday on La Grande Jatte",
    artist: "Georges Seurat",
    medium: "Pointillism",
    rating: 4,
    description: "A park scene built from thousands of tiny dots, 1884–1886.",
    image: `${WIKI}/7/7d/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg/960px-A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg`,
  },
  {
    id: 7,
    title: "The Scream",
    artist: "Edvard Munch",
    medium: "Pastel",
    rating: 5,
    description: "Anxiety under a blood-red sky, 1893.",
    image: `${WIKI}/c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg/960px-Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg`,
  },
  {
    id: 8,
    title: "American Gothic",
    artist: "Grant Wood",
    medium: "Oil",
    rating: 4,
    description: "A farmer and his daughter in front of a white house, 1930.",
    image: `${WIKI}/c/cc/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg/960px-Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg`,
  },
];

// "Load" the starter gallery. It's local data, but kept async (returns a
// Promise) so you call it the same way you would call a real API.
export async function getArtworks() {
  return ARTWORKS;
}

// POST a new artwork to a real API (DummyJSON). It is a MOCK: it confirms
// success and echoes your data back, but does not actually save it, and it
// returns the same id every time — so we make our own unique id here.
export async function addArtwork(form) {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: form.title,
      brand: form.artist,
      thumbnail: form.image,
      category: form.medium,
      description: form.description,
    }),
  });
  if (!res.ok) throw new Error("Could not add your artwork");
  await res.json();

  return {
    id: crypto.randomUUID(),
    title: form.title,
    artist: form.artist,
    image: form.image,
    medium: form.medium,
    description: form.description,
    rating: Number(form.rating),
  };
}
