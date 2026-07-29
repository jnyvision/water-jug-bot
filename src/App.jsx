import { useState } from 'react'
import './App.css'

export default function App() {
  const [pressed, setPressedState] = useState(false)
  const [loading, setLoading] = useState(false)
  const [customMessage, setCustomMessage] = useState('')

  const handlePress = async () => {
    setLoading(true)
    
    try {
      const message = customMessage.trim()
  ? `💧 Water jug: ${customMessage.trim()}`
  : '💧 Water jug needs refilling!'
      
      const response = await fetch('/.netlify/functions/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      
      if (response.ok) {
        setPressedState(true)
        setCustomMessage('')
        setTimeout(() => setPressedState(false), 2000)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="content">
        <h1>Water Jug</h1>
        
        <input
          type="text"
          placeholder="Add a note (optional)"
          value={customMessage}
          onChange={(e) => setCustomMessage(e.target.value)}
          className="message-input"
          disabled={loading || pressed}
        />
        
        <button 
          onClick={handlePress}
          disabled={loading || pressed}
          className={`button ${pressed ? 'success' : ''}`}
        >
          {pressed ? '✓ Sent!' : loading ? 'Sending...' : '💧 Refill'}
        </button>

        {pressed && <p className="confirm">Jonathan has been notified</p>}
      </div>
    </div>
  )
}
