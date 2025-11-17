import React, { useState, useEffect } from 'react'

import Users from './components/Users'

export default function App () {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `You clicked ${count} times`
  }, [count])

  return (
    <div>
      <h1>Hello from App.jsx</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Users />
    </div>
  )
}
