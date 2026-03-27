import { useEffect, useState } from 'react'
import type { User, UserDetails } from '../types/types'

interface DetailsProps {
  user: User | null
}

export function Details({ user }: DetailsProps) {
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!user) {
      setUserDetails(null)
      return
    }

    // Создаем новый контроллер для каждого запроса
    const controller = new AbortController()

    const loadUserDetails = async () => {
      setLoading(true)
      setError(null)

      try {
        const res = await fetch(
          `https://raw.githubusercontent.com/efrem005/ra-hooks-context-useEffect/main/data/${user.id}.json`,
          { signal: controller.signal }
        )
        if (!res.ok) {
          throw new Error('Ошибка загрузки данных пользователя')
        }
        const data: UserDetails = await res.json()
        setUserDetails(data)
        setLoading(false)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
          setLoading(false)
        }
      }
    }

    loadUserDetails()

    // Cleanup: отменяем запрос при размонтировании или перед новым запуском эффекта
    return () => {
      controller.abort()
    }
  }, [user])

  if (!user) {
    return <div className="details-empty">Выберите пользователя из списка</div>
  }

  if (loading) {
    return <div className="loading">Загрузка данных...</div>
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  if (!userDetails) {
    return null
  }

  return (
    <div className="details-card">
      <img src={userDetails.avatar} alt={userDetails.name} className="details-avatar" />
      <h2>{userDetails.name}</h2>
      <div className="details-info">
        <p><strong>Город:</strong> {userDetails.details.city}</p>
        <p><strong>Компания:</strong> {userDetails.details.company}</p>
        <p><strong>Должность:</strong> {userDetails.details.position}</p>
      </div>
    </div>
  )
}
