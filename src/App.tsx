import { useState } from 'react'
import './App.css'

const CAT_TOYS = ['feather wand', 'laser pointer', 'cardboard tunnel', 'catnip']

function App() {
  const [favorites, setFavorites] = useState<string[]>(['feather wand'])

  const toggle = (toy: string) => {
    setFavorites((current) =>
      current.includes(toy) ? current.filter((item) => item !== toy) : [...current, toy],
    )
  }

  return (
    <main className="cat-app">
      <h1>Feline Wishlist 🧶</h1>
      <p className="cat-copy">Pick today&apos;s treats and toys for the house cat.</p>
      <ul className="cat-list">
        {CAT_TOYS.map((toy) => (
          <li key={toy}>
            <label>
              <input
                type="checkbox"
                checked={favorites.includes(toy)}
                onChange={() => toggle(toy)}
              />
              {toy}
            </label>
          </li>
        ))}
      </ul>
      <p className="cat-status">Selected: {favorites.join(', ') || 'none yet'}</p>
      <button
        type="button"
        onClick={() => setFavorites(['feather wand'])}
      >
        Reset for a peaceful night
      </button>
    </main>
  )
}

export default App
