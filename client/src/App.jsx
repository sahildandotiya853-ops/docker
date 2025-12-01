import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState("")

  useEffect(() => {
    fetch('http://localhost:3000/api/message')
      .then((response) => {
        return response.json()
      })
      .then((data) => setCount(data.message))
      .catch((error) => {
        console.error('Error fetching data:', error)
        setError(error.message)
      })
  }, [])

  return (
    <>
      <h1>Vite + React</h1>
      <h3>Data: {count}</h3>
    </>
  )
}

export default App
