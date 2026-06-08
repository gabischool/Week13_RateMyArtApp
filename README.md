# 🎨 Week 13 — Rate My Art (React Assignment)

Welcome to your Week 13 assignment! You'll build a small **art gallery** app where
people can browse artwork and **submit their own** through a form.

This assignment tests three things you've been learning:

1. **Tailwind CSS** — making a clean, responsive, good-looking UI.
2. **Forms with react-hook-form** — building inputs with validation.
3. **Submitting a form** — sending the data to an API and updating the screen.

You are **not** starting from a blank page. The project setup and the data layer
are done for you. Your job is to build the three React components that make the
app work.

---

## What the app does

- When it loads, it shows a **gallery** of artworks (a starter set is provided).
- There is a **form** where a user types in a new piece of art (title, artist, an
  image link, the medium, a rating, and a description).
- When the form is submitted, the new artwork is sent to an API and then appears
  **at the top of the gallery**.

---

## What's provided vs. what you build

**Provided (don't touch):**
- The whole project setup (Vite, Tailwind, React).
- `src/api/dummyjson.js` — gives you two ready-to-use functions:
  - `getArtworks()` — returns the starter list of artworks.
  - `addArtwork(formData)` — sends a new artwork to the API and returns the saved
    artwork object. (More on this in **About the data** below.)

**You build (look for the `TODO` comments inside each file):**
- `src/App.jsx` — holds the list of artworks; renders the header, the form, and
  the gallery grid.
- `src/components/ArtCard.jsx` — displays one artwork nicely.
- `src/components/AddArtForm.jsx` — the form, built with react-hook-form.

Each file already has a basic structure and short TODOs telling you what goes
where. Follow them in order.

---

## Getting started (Git workflow)

You will **fork** this repository, work on your **own branch**, and open a **pull
request** when you're done.

1. **Fork** this repo to your own GitHub account (use the "Fork" button on GitHub).

2. **Clone** your fork to your computer:
   ```bash
   git clone https://github.com/<your-username>/rate-my-art-starter.git
   cd rate-my-art-starter
   ```

3. **Create your own branch** to work on:
   ```bash
   git checkout -b my-solution
   ```

4. **Install the dependencies** and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
   Open the URL it prints (usually http://localhost:5173). The page will look
   mostly empty at first — that's expected. It fills in as you complete the TODOs.

5. **Save your work as you go** with small, clear commits:
   ```bash
   git add .
   git commit -m "Build the ArtCard component"
   ```

---

## Your tasks in detail

> Tip: build it in this order — **ArtCard → App → AddArtForm** — so you can see
> the gallery appear before you tackle the form.

### 1) `ArtCard.jsx`
Show a single artwork. It receives one artwork through props. Display the image,
the title, the artist, the medium (as a small badge), the description, and the
rating shown as **1–5 stars**. Make the card look polished with Tailwind —
rounded corners, spacing, a shadow, and a nice layout.

### 2) `App.jsx`
This is the "brain" of the app. Store the artworks in state. When the app loads,
fetch them with `getArtworks()` and save them. Render a **header**, the
**AddArtForm**, and a **responsive grid** of `ArtCard`s. You'll also write a small
function that adds a new artwork to the front of the list — pass it down to the
form so the form can call it after a successful submit.

### 3) `AddArtForm.jsx`
Build the form with **react-hook-form**. It has fields for title, artist, image
URL, medium, rating, and description. Add **validation rules** and show an error
message under any field that's invalid. When the form is submitted with valid
data, call `addArtwork()`, hand the new artwork up to `App`, and reset the form.

---

## Form requirements (validation)

Your form must validate before it submits:

- **Title, Artist, Medium** — required.
- **Image URL** — required, and must look like a link (starts with `http`).
- **Rating** — required, a number from **1 to 5**.
- **Description** — optional.
- Show a helpful error message under each invalid field.
- The submit button should be **disabled while the form is submitting**.
- After a successful submit, **clear the form**.

---

## About the data (read this!)

The gallery's starter artworks are local data, but the **form really does send
your data to an API** (`addArtwork` calls DummyJSON behind the scenes). DummyJSON
is a free practice API — it confirms the submission and sends your data back, but
it does **not** permanently save it. That means any art you add lives only in the
app's memory and disappears when you refresh. **That is expected** — your job is
to make the submit flow work, not to build a real database.

---

## Acceptance checklist

You're done when all of these are true:

- [ ] The gallery loads and shows the starter artworks.
- [ ] Each card shows image, title, artist, medium badge, description, and stars.
- [ ] The form has all six fields and validates them with helpful messages.
- [ ] Submitting invalid data is blocked and shows the errors.
- [ ] Submitting valid data adds a new card to the **top** of the gallery and
      clears the form.
- [ ] The layout is responsive and styled with Tailwind (not plain/unstyled).
- [ ] There are no errors in the browser console.

---

## How to submit

1. Make sure everything works and commit your final changes.
2. Push your branch to your fork:
   ```bash
   git push origin my-solution
   ```
3. On GitHub, open a **Pull Request** from your branch back to this repository.
4. In the pull request description, write a sentence or two about anything you
   found tricky.

---

## Stretch goals (optional, for extra polish)

- Add a **search box** that filters the gallery by title or artist as you type.
- Make the rating a row of **clickable stars** instead of a number input.
- Add a **"like ❤️"** button on each card that counts up.
- Sort the gallery by rating (high → low).

## Helpful docs
- react-hook-form: https://react-hook-form.com/get-started
- Tailwind CSS: https://tailwindcss.com/docs/utility-first

Good luck — and make it look great! 🎨
