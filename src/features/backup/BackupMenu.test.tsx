import 'fake-indexeddb/auto'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SecondTakeDB, getAllProgress, upsertDraft } from '@/data'
import { createEmptyDayProgress, type BackupManifest } from '@/domain'
import { BackupMenu } from './BackupMenu'

let testDb: SecondTakeDB
let dbCounter = 0

beforeEach(() => {
  dbCounter += 1
  testDb = new SecondTakeDB(`second-take-backup-test-${dbCounter}`)
})

afterEach(async () => {
  testDb.close()
  await testDb.delete()
})

describe('BackupMenu', () => {
  it('rejects malformed JSON without mutating Dexie', async () => {
    const user = userEvent.setup()
    await upsertDraft(1, { take1Text: 'Existing protected draft.' }, testDb)

    render(<BackupMenu database={testDb} />)

    const fileInput = screen.getByLabelText('Upload backup JSON file')
    const badFile = new File(['{not valid json'], 'bad.json', {
      type: 'application/json',
    })

    await user.upload(fileInput, badFile)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /not valid JSON/i,
      )
    })

    const records = await getAllProgress(testDb)
    expect(records).toHaveLength(1)
    expect(records[0].take1Text).toBe('Existing protected draft.')
  })

  it('rejects schema-invalid JSON manifest without mutating Dexie', async () => {
    const user = userEvent.setup()
    await upsertDraft(1, { take1Text: 'Safe draft.' }, testDb)

    render(<BackupMenu database={testDb} />)

    const fileInput = screen.getByLabelText('Upload backup JSON file')
    const invalidSchema = new File(
      [JSON.stringify({ version: 2, exportedAt: 'bad', progress: [] })],
      'invalid.json',
      { type: 'application/json' },
    )

    await user.upload(fileInput, invalidSchema)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /Invalid backup file/i,
      )
    })

    const records = await getAllProgress(testDb)
    expect(records[0].take1Text).toBe('Safe draft.')
  })

  it('previews a valid backup manifest and restores only after explicit confirmation', async () => {
    const user = userEvent.setup()
    const onProgressRestored = vi.fn()
    await upsertDraft(1, { take1Text: 'Before restore.' }, testDb)

    const validManifest: BackupManifest = {
      version: 1,
      exportedAt: '2026-12-22T12:00:00.000Z',
      progress: [
        {
          ...createEmptyDayProgress(1, '2026-12-20T09:00:00.000Z'),
          status: 'passed',
          take1Text: 'Restored Day 1',
          passedAt: '2026-12-20T09:30:00.000Z',
        },
        {
          ...createEmptyDayProgress(2, '2026-12-21T09:00:00.000Z'),
          status: 'in_progress',
          take1Text: 'Restored Day 2',
        },
      ],
    }

    render(
      <BackupMenu
        database={testDb}
        onProgressRestored={onProgressRestored}
      />,
    )

    const fileInput = screen.getByLabelText('Upload backup JSON file')
    const goodFile = new File([JSON.stringify(validManifest)], 'backup.json', {
      type: 'application/json',
    })

    await user.upload(fileInput, goodFile)

    // Preview dialog must appear before DB changes
    expect(
      await screen.findByRole('dialog', { name: 'Restore progress backup?' }),
    ).toBeInTheDocument()
    const beforeConfirm = await getAllProgress(testDb)
    expect(beforeConfirm[0].take1Text).toBe('Before restore.')
    expect(onProgressRestored).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Restore backup' }))

    await waitFor(() => {
      expect(onProgressRestored).toHaveBeenCalledTimes(1)
    })

    const restored = await getAllProgress(testDb)
    expect(restored.map((item) => item.dayId)).toEqual([1, 2])
    expect(restored[0].take1Text).toBe('Restored Day 1')
    expect(restored[0].status).toBe('passed')
    expect(restored[1].take1Text).toBe('Restored Day 2')
  })
})
