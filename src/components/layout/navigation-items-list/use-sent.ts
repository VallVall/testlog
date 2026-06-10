interface SentItem {
  id: string
  title: string
}

export function useSent(): { data: SentItem[] } {
  return {
    data: [
      { id: '1', title: 'Work' },
      { id: '2', title: 'Personal' },
    ],
  }
}
