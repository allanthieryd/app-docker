import { useState, type FormEvent } from 'react'
import './Hello.css'

function Hello() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmittedName(name)
  }

  return (
    <div className="hello-container">
      <h1>Page Hello</h1>

      <form onSubmit={handleSubmit} className="hello-form">
        <div className="form-group">
          <label htmlFor="name">Entrez votre nom :</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom..."
            className="name-input"
          />
        </div>
        <button type="submit" className="submit-button">
          Valider
        </button>
      </form>

      {submittedName && (
        <div className="greeting">
          <h2>Hello {submittedName} !</h2>
        </div>
      )}

      <div className="back-link">
        <a href="/">← Retour à l'accueil</a>
      </div>
    </div>
  )
}

export default Hello