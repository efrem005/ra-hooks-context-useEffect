import { useState } from 'react'
import './App.css'
import { Details } from './components/Details'
import { List } from './components/List'
import type { User } from './types/types'

function App() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const handleSelectUser = (user: User) => {
    setSelectedUser(user)
  }

  return (
    <div className="app-container">
      <div className="list-panel">
        <h2>Пользователи</h2>
        <List selectedUserId={selectedUser?.id ?? null} onSelectUser={handleSelectUser} />
      </div>
      <div className="details-panel">
        <Details user={selectedUser} />
      </div>
    </div>
  )
}

export default App
