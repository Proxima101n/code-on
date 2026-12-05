import { beforeEach, describe, expect, it } from 'vitest'
import { progressSchema, useProgressStore } from './useProgressStore'

describe('useProgressStore', () => {
  beforeEach(() => {
    useProgressStore.setState({ completedPartIds: [] })
  })

  it('marks a part as completed', () => {
    useProgressStore.getState().togglePart('part-1')

    expect(useProgressStore.getState().completedPartIds).toEqual(['part-1'])
  })

  it('unmarks a completed part', () => {
    useProgressStore.getState().togglePart('part-1')
    useProgressStore.getState().togglePart('part-1')

    expect(useProgressStore.getState().completedPartIds).toEqual([])
  })

  it('resets all progress', () => {
    useProgressStore.getState().togglePart('part-1')
    useProgressStore.getState().togglePart('part-2')
    useProgressStore.getState().resetProgress()

    expect(useProgressStore.getState().completedPartIds).toEqual([])
  })

  it('rejects malformed persisted progress', () => {
    expect(progressSchema.safeParse({ completedPartIds: [1, 2] }).success).toBe(false)
    expect(progressSchema.safeParse({ completedPartIds: ['part-1'] }).success).toBe(true)
  })
})
