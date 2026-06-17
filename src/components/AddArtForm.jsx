import { useForm } from 'react-hook-form'
import { addArtwork } from '../api/dummyjson'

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
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      title: '',
      artist: '',
      image: '',
      medium: '',
      rating: '',
      description: ''
    }
  })


  // TODO 2: write your submit handler. It should:
  //   - call addArtwork(values) to send the data to the API (it returns the new art)
  //   - call onAdded(...) with the new artwork so App can add it to the gallery
  //   - reset the form

  const yourSubmitHandler = async (data) => {
    try {
    const formattedData = { ...data, rating: Number(data.rating) };
    const newArt = await addArtwork(formattedData);
    onAdded(newArt);
    reset();
  } catch (error) {
    console.error('Error adding artwork:', error);
  }
  };

      {/* TODO 3: build the <form>.
          - Connect it to handleSubmit(yourSubmitHandler).
          - Add an input for each field and register() it.
          - Add validation rules:
              * title, artist, medium  -> required
              * image                  -> required AND must look like a URL
              * rating                 -> required, a number between 1 and 5
          - Under each field, show its error message when it is invalid.
          - Add a submit button. Disable it while the form is submitting. */}
      
    
  return (
    <div className ="flex justify-center items-center min-h-screen  p-4">
      <div className="w-full max-w-md bg-stone-100 rounded-3xl p-6  text-zinc-800">
        
        <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 mb-1">
          Share your masterpiece
        </h2>
        <div className="text-xl mb-3">🖌️</div>
        <p className="text-sm text-zinc-500 mb-6 font-medium">
          Paste an image link and tell us about your art.
        </p>

       
        <form onSubmit={handleSubmit(yourSubmitHandler)} className="space-y-4">
    
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Title</label>
              <input 
                type="text"
                placeholder="Sunset over the"
                {...register('title', { required: 'Title is required' })}
                className="w-full bg-stone-50 border border-zinc-300 rounded-xl px-3 py-2 text-sm focus:outline-none  placeholder-zinc-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Artist</label>
              <input
                type="text"
                placeholder="Your name"
                {...register('artist', { required: 'Artist is required' })}
                className="w-full bg-stone-50 border border-zinc-300 rounded-xl px-3 py-2 text-sm focus:outline-none placeholder-zinc-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">Image URL</label>
            <input
              type="text"
              placeholder="https://example.com/my-art.jpg"
              {...register('image', { 
                required: 'Image URL is required',
                pattern: {
                  value: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/,
                  message: 'Please enter a valid URL'
                }
              })}
              className="w-full bg-stone-50 border border-zinc-300 rounded-xl px-3 py-2 text-sm focus:outline-none placeholder-zinc-400"
            />
        
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Medium</label>
              <input
                type="text"
                placeholder="Oil, digital, phot"
                {...register('medium', { required: 'Medium is required' })}
                className="w-full bg-stone-50 border border-zinc-300 rounded-xl px-3 py-2 text-sm focus:outline-none placeholder-zinc-400"
              />
      
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Rating (1–5)</label>
              <input
                type="number"
                placeholder="5"
                {...register('rating', { 
                  required: 'Rating is required', 
                  min: { value: 1, message: 'Min rating is 1' }, 
                  max: { value: 5, message: 'Max rating is 5' } 
                })}
                className="w-full bg-stone-50 border border-zinc-300 rounded-xl px-3 py-2 text-sm focus:outline-none placeholder-zinc-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">Description</label>
            <textarea
              rows="3"
              placeholder="A few words about your piece..."
              {...register('description', { required: 'Description is required' })}
              className="w-full bg-stone-50 border border-zinc-300 rounded-xl px-3 py-2 text-sm focus:outline-none placeholder-zinc-400 resize-none"
            ></textarea>
          
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold py-2.5 px-4 rounded-xl shadow transition duration-200 mt-2 flex items-center justify-center gap-1 text-sm cursor-pointer disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Adding...' : '+ Add to gallery'}
          </button>
        </form>
      </div>
    </div>
    
  );
}
