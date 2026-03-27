import { useEffect, useState } from 'react'
import type { User } from '../types/types'

interface ListProps {
  selectedUserId: number | null
  onSelectUser: (user: User) => void
}

export function List({ selectedUserId, onSelectUser }: ListProps) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Создаем новый контроллер для каждого запроса
    const controller = new AbortController()

    const loadUsers = async () => {
      try {
        const res = await fetch(
          'https://raw.githubusercontent.com/efrem005/ra-hooks-context-useEffect/main/data/users.json',
          { signal: controller.signal }
        )
        if (!res.ok) {
          throw new Error('Ошибка загрузки списка пользователей')
        }
        const data: User[] = await res.json()
        setUsers(data)
        setLoading(false)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
          setLoading(false)
        }
      }
    }

    loadUsers()

    // Cleanup: отменяем запрос при размонтировании или перед новым запуском эффекта
    return () => {
      controller.abort()
    }
  }, [])

  if (loading) {
    return <div className="loading">Загрузка списка...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li
          key={user.id}
          className={`user-item ${selectedUserId === user.id ? 'active' : ''}`}
          onClick={() => onSelectUser(user)}
        >
          {user.name}
        </li>
      ))}
    </ul>
  )
}
