import React, { useState, useEffect } from 'react'

import UsersList from './UsersList'

export default function Users () {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(users => {
        setData(users)
        setLoading(false)
      })
      .catch(error => console.error(error))
  }, [])

  if (loading) {
    return <div>Loading...</div>
  }
  return (
    <div>
      <h2>Users</h2>
      <UsersList data={data} />
    </div>
  )
}
