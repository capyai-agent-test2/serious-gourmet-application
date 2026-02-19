import { useMemo, useState } from 'react'
import './App.css'

const FACTS = [
  'Cats can rotate their ears 180 degrees.',
  'Most cats sleep for 13-16 hours a day.',
  'A cat&apos;s nose print is as unique as a human fingerprint.',
  'Kittens begin dreaming after 7 days old.',
]

function App() {
  const [seed, setSeed] = useState(0)
  const currentFact = useMemo(() => FACTS[seed % FACTS.length], [seed])

  return (
    <main className="cat-app">
      <h1>Cat Fact Generator 📚</h1>
      <p className="cat-copy">Learn one purr-fect fact at a time.</p>
      <blockquote>{currentFact}</blockquote>
      <button type="button" onClick={() => setSeed((value) => value + 1)}>
        Tell me another fact
      </button>
      <p className="cat-status">Fact #{((seed % FACTS.length) + 1).toString()}</p>
    </main>
  )
}

export default App
