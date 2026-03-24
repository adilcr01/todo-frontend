import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [items, setItems] = useState([])
  const [title, setTitle] = useState('')

  // Fetch items from the API Gateway
  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await axios.get('http://localhost:9000/api/wishlist/')
      setItems(response.data)
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  // Create a new item
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:9000/api/wishlist/', {
        title: title,
        description: "Added from React UI"
      })
      setTitle('')
      fetchItems() // Refresh the list
    } catch (error) {
      console.error("Error creating item:", error)
    }
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Microservice Wishlist</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="New Item Title"
          required 
          style={{ padding: '0.5rem', marginRight: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem' }}>Add Item</button>
      </form>

      <ul>
        {items.map(item => (
          <li key={item.id}>
            <strong>{item.title}</strong> - {item.description}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App