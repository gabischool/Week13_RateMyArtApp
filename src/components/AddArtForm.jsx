import { useForm } from "react-hook-form";
import { addArtwork } from "../api/dummyjson";

// ===========================================================================
// YOUR JOB: build the "Add art" form using react-hook-form.
//
// Fields the form needs:
//   title, artist, image (URL), medium, rating (1–5), description
//
// When the form is submitted with valid data, send it to the API and tell the
// parent (App) about the new artwork through the onAdded prop.
// ===========================================================================

export default function AddArtForm({ onAdded }) {
  // TODO 1: set up react-hook-form.
  //   - get register, handleSubmit, reset, and formState.errors from useForm()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  // TODO 2: write your submit handler. It should:
  //   - call addArtwork(values) to send the data to the API (it returns the new art)
  //   - call onAdded(...) with the new artwork so App can add it to the gallery
  //   - reset the form
  const onSubmit = async (values) => {
    const newArt = await addArtwork(values);
    onAdded(newArt);
    reset();
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <h2 className="text-3xl font-bold text-gray-900">
        Share your masterpiece 🖋️
      </h2>
      <p className="text-3sm text-gray-500 mt-1 mb-5">
        Paste an image link and tell us about your art.
      </p>

      {/* TODO 3: build the <form>.
          - Connect it to handleSubmit(yourSubmitHandler).
          - Add an input for each field and register() it.
          - Add validation rules:
              * title, artist, medium  -> required
              * image                  -> required AND must look like a URL
              * rating                 -> required, a number between 1 and 5
          - Under each field, show its error message when it is invalid.
          - Add a submit button. Disable it while the form is submitting. */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Sunset over the..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-xs text-red-500 mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Artist
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("artist", { required: "Artist is required" })}
            />
            {errors.artist && (
              <p className="text-xs text-red-500 mt-1">
                {errors.artist.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Image URL
          </label>
          <input
            type="text"
            placeholder="https://example.com/my-art.jpg"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            {...register("image", {
              required: "Image URL is required",
              pattern: {
                value: /^https?:\/\//i,
                message: "Must be a valid link starting with http",
              },
            })}
          />
          {errors.image && (
            <p className="text-xs text-red-500 mt-1">{errors.image.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Medium
            </label>
            <input
              type="text"
              placeholder="Oil, digital, photo..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("medium", { required: "Medium is required" })}
            />
            {errors.medium && (
              <p className="text-xs text-red-500 mt-1">
                {errors.medium.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating (1–5)
            </label>
            <input
              type="number"
              placeholder="5"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              {...register("rating", {
                required: "Rating is required",
                valueAsNumber: true,
                min: { value: 1, message: "Minimum is 1" },
                max: { value: 5, message: "Maximum is 5" },
              })}
            />
            {errors.rating && (
              <p className="text-xs text-red-500 mt-1">
                {errors.rating.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            placeholder="A few words about your piece..."
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            {...register("description")}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg py-2.5 transition-colors"
        >
          {isSubmitting ? "Adding..." : "+ Add to gallery"}
        </button>
      </form>
    </div>
  );
}
