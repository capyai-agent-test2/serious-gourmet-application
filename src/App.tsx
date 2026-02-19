import { FormEvent, useState } from 'react'
import './App.css'

const OPTIONS = ['Morning', 'Noon nap', 'Evening']

function App() {
  const [name, setName] = useState('Purrlock')
  const [selected, setSelected] = useState('Morning')
  const [message, setMessage] = useState('')

  const saveShift = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage(`${name || 'The cat'} is scheduled for the ${selected.toLowerCase()} routine.`)
  }

  return (
    <main className="cat-app">
      <h1>Cat Scheduler 😴</h1>
      <p className="cat-copy">Plan a cozy routine and print a tiny schedule.</p>
      <form onSubmit={saveShift} className="cat-form">
        <label>
          Cat name
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <fieldset>
          <legend>Preferred time</legend>
          {OPTIONS.map((slot) => (
            <label key={slot}>
              <input
                type="radio"
                name="shift"
                checked={selected === slot}
                onChange={() => setSelected(slot)}
              />
              {slot}
            </label>
          ))}
        </fieldset>
        <button type="submit">Save cozy shift</button>
      </form>
      {message ? <p className="cat-status">{message}</p> : null}
    </main>
  )
}

export default App
