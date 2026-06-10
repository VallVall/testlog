import { useEffect, useState } from 'react'

interface SendEmailItem {
  id: string
  message: string
}

const mockData: SendEmailItem[] = [
  { id: '1', message: 'To team' },
  { id: '2', message: 'Newsletter' },
]

export function useSendEmail(): { data: SendEmailItem[]; isLoading: boolean } {
  const [data, setData] = useState<SendEmailItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockData)
      setIsLoading(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return { data, isLoading }
}
