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

  // TODO 2: write your submit handler. It should:
  //   - call addArtwork(values) to send the data to the API (it returns the new art)
  //   - call onAdded(...) with the new artwork so App can add it to the gallery
  //   - reset the form

  return (
    <div>
      <h2>Share your art</h2>

      {/* TODO 3: build the <form>.
          - Connect it to handleSubmit(yourSubmitHandler).
          - Add an input for each field and register() it.
          - Add validation rules:
              * title, artist, medium  -> required
              * image                  -> required AND must look like a URL
              * rating                 -> required, a number between 1 and 5
          - Under each field, show its error message when it is invalid.
          - Add a submit button. Disable it while the form is submitting. */}
      <form></form>
    </div>
  )
}
