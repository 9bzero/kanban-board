export type Priority = 'low' | 'medium' | 'high'
export type Card = { id: string; title: string; description: string; priority: Priority }
export type Column = { id: string; title: string; cards: Card[] }

export function addCard(columns: Column[], colId: string, card: Card): Column[] {
  return columns.map((c) => (c.id === colId ? { ...c, cards: [...c.cards, card] } : c))
}

export function deleteCard(columns: Column[], colId: string, cardId: string): Column[] {
  return columns.map((c) =>
    c.id === colId ? { ...c, cards: c.cards.filter((card) => card.id !== cardId) } : c,
  )
}

/** Move a card to the end of another column. Returns the input unchanged for no-ops. */
export function moveCard(columns: Column[], cardId: string, fromCol: string, toCol: string): Column[] {
  if (fromCol === toCol) return columns
  const card = columns.find((c) => c.id === fromCol)?.cards.find((c) => c.id === cardId)
  if (!card) return columns
  return columns.map((c) => {
    if (c.id === fromCol) return { ...c, cards: c.cards.filter((x) => x.id !== cardId) }
    if (c.id === toCol) return { ...c, cards: [...c.cards, card] }
    return c
  })
}
