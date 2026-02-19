import { useState } from 'react'
import './App.css'

const statusUpdates = ['Nap window opened', 'Whiskers aligned', 'Purr engine online', 'Treats loaded']

function App() {
  const [purrs, setPurrs] = useState(0)
  const status = statusUpdates[purrs % statusUpdates.length]

  return (
    <main className="cat-app">
      <p className="cat-kicker">Cat Ops Command Center</p>
      <h1>Welcome to Cat Hub 🐾</h1>
      <p className="cat-copy">
        Every click gives the cat one more purr. Track status and keep the litterbox of
        joy tidy.
      </p>
      <button onClick={() => setPurrs((count) => count + 1)}>
        {purrs === 0 ? 'Give a single pat' : 'Give one more purr'}
      </button>
      <p className="cat-status">Total purrs: <strong>{purrs}</strong></p>
      <p className="cat-status">System status: {status}</p>
    </main>
  )
}

export default App
