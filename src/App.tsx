import { useState } from 'react'
import './App.css'

const catStories = [
  {
    title: 'The brave window watcher',
    text: 'A cat once guarded the afternoon sun for an entire hour.',
  },
  {
    title: 'The midnight patrol',
    text: 'Every night at 2:00 AM, a single patrol check of all rooms occurs.',
  },
  {
    title: 'The purr ritual',
    text: 'Three slow stretches, two yawns, one gentle nap.',
  },
]

function App() {
  const [selected, setSelected] = useState(0)

  return (
    <main className="cat-app">
      <h1>Cat Logbook 📘</h1>
      <p className="cat-copy">Review daily feline events. Choose one card to pin.</p>
      <ol className="cat-list">
        {catStories.map((story, index) => (
          <li key={story.title}>
            <button type="button" onClick={() => setSelected(index)}>
              {story.title}
            </button>
          </li>
        ))}
      </ol>
      <article className="cat-story">
        <h2>{catStories[selected].title}</h2>
        <p>{catStories[selected].text}</p>
      </article>
    </main>
  )
}

export default App
