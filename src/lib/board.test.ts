import { describe, expect, it } from 'vitest'
import { addCard, deleteCard, moveCard, type Column } from './board'

const board = (): Column[] => [
  { id: 'todo', title: 'To Do', cards: [{ id: '1', title: 'A', description: '', priority: 'low' }] },
  { id: 'done', title: 'Done', cards: [] },
]

describe('board operations', () => {
  it('adds a card only to the target column, without mutating the input', () => {
    const before = board()
    const after = addCard(before, 'done', { id: '2', title: 'B', description: '', priority: 'high' })
    expect(after[1].cards.map((c) => c.id)).toEqual(['2'])
    expect(after[0].cards).toHaveLength(1)
    expect(before[1].cards).toHaveLength(0)
  })

  it('deletes a card by id', () => {
    expect(deleteCard(board(), 'todo', '1')[0].cards).toEqual([])
    expect(deleteCard(board(), 'todo', 'missing')[0].cards).toHaveLength(1)
  })

  it('moves a card between columns', () => {
    const after = moveCard(board(), '1', 'todo', 'done')
    expect(after[0].cards).toEqual([])
    expect(after[1].cards.map((c) => c.title)).toEqual(['A'])
  })

  it('treats same-column and unknown-card moves as no-ops', () => {
    const before = board()
    expect(moveCard(before, '1', 'todo', 'todo')).toBe(before)
    expect(moveCard(before, 'nope', 'todo', 'done')).toBe(before)
  })
})
