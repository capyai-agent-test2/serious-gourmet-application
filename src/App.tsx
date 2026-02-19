import { useState } from 'react'
import './App.css'

const MOODS = [
  { label: 'curious', icon: '🐈', trait: 'sniffing every corner', energy: 3 },
  { label: 'hungry', icon: '🐱', trait: 'staring at food bowl', energy: 5 },
  { label: 'sleepy', icon: '😴', trait: 'circling a warm patch', energy: 1 },
  { label: 'playful', icon: '🧶', trait: 'chasing imaginary lasers', energy: 4 },
]

function App() {
  const [catName, setCatName] = useState('Mochi')
  const [selectedMood, setSelectedMood] = useState(0)

  const mood = MOODS[selectedMood]

  return (
    <main className="cat-app">
      <h1>Cat Mood Board 😸</h1>
      <label className="cat-label">
        Current feline:
        <input
          value={catName}
          onChange={(event) => setCatName(event.target.value)}
          placeholder="Name a cat"
        />
      </label>
      <p className="cat-copy">
        {catName || 'The cat'} looks <strong>{mood.label}</strong> — {mood.trait}.
      </p>
      <p className="cat-status">Energy: {mood.energy}/5</p>
      <div className="cat-mood-grid" role="group" aria-label="cat moods">
        {MOODS.map((item, index) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setSelectedMood(index)}
            aria-pressed={selectedMood === index}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </div>
    </main>
  )
}

export default App
