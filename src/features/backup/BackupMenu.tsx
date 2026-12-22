import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { AlertCircle, Database, Download, Trash2, Upload } from 'lucide-react'
import {
  clearAudioOnly,
  getAllProgress,
  getMeta,
  replaceAllProgress,
  setMeta,
  type SecondTakeDB,
} from '@/data'
import type { BackupManifest } from '@/domain'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/ui'
import {
  createBackupManifest,
  downloadBackupJson,
  formatBackupDate,
  formatBytes,
  parseAndValidateBackupJson,
} from './backupUtils'
import { ImportPreviewDialog } from './ImportPreviewDialog'

export interface BackupMenuProps {
  database?: SecondTakeDB
  onProgressRestored?: () => Promise<void> | void
}

export function BackupMenu({
  database,
  onProgressRestored,
}: BackupMenuProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(null)
  const [storageUsage, setStorageUsage] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [pendingManifest, setPendingManifest] = useState<BackupManifest | null>(
    null,
  )
  const [previewOpen, setPreviewOpen] = useState(false)
  const [isRestoring, setIsRestoring] = useState(false)

  const [clearDialogOpen, setClearDialogOpen] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  useEffect(() => {
    if (!popoverOpen) return
    let active = true

    const loadStats = async () => {
      const savedDate = await getMeta('lastBackupAt', database)
      if (!active) return
      setLastBackupAt(typeof savedDate === 'string' ? savedDate : null)

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.storage?.estimate === 'function'
      ) {
        try {
          const estimate = await navigator.storage.estimate()
          if (!active) return
          if (typeof estimate.usage === 'number') {
            const quotaLabel =
              typeof estimate.quota === 'number' && estimate.quota > 0
                ? ` / ${formatBytes(estimate.quota)}`
                : ''
            setStorageUsage(`${formatBytes(estimate.usage)}${quotaLabel}`)
          }
        } catch {
          setStorageUsage(null)
        }
      }
    }

    void loadStats()
    return () => {
      active = false
    }
  }, [database, popoverOpen])

  const handleExport = async () => {
    setErrorMessage(null)
    setStatusMessage(null)
    try {
      const records = await getAllProgress(database)
      const manifest = createBackupManifest(records)
      downloadBackupJson(manifest)
      await setMeta('lastBackupAt', manifest.exportedAt, database)
      setLastBackupAt(manifest.exportedAt)
      setStatusMessage(
        `Exported ${manifest.progress.length} day ${manifest.progress.length === 1 ? 'record' : 'records'}.`,
      )
    } catch {
      setErrorMessage('Could not export backup. Please try again.')
    }
  }

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setErrorMessage(null)
    setStatusMessage(null)

    const text = await file.text()
    const result = parseAndValidateBackupJson(text)

    if (!result.ok) {
      setErrorMessage(result.error)
      setPopoverOpen(true)
      return
    }

    setPendingManifest(result.manifest)
    setPopoverOpen(false)
    setPreviewOpen(true)
  }

  const handleConfirmRestore = async (manifest: BackupManifest) => {
    setIsRestoring(true)
    setErrorMessage(null)
    try {
      await replaceAllProgress(manifest, database)
      await onProgressRestored?.()
      setPreviewOpen(false)
      setPendingManifest(null)
      setStatusMessage(
        `Restored ${manifest.progress.length} day ${manifest.progress.length === 1 ? 'record' : 'records'}.`,
      )
    } catch {
      setErrorMessage(
        'Restore failed. Existing progress was kept unchanged.',
      )
      setPreviewOpen(false)
    } finally {
      setIsRestoring(false)
    }
  }

  const handleClearAudio = async () => {
    setIsClearing(true)
    setErrorMessage(null)
    try {
      await clearAudioOnly(database)
      setClearDialogOpen(false)
      setStatusMessage('All recorded audio blobs cleared. Progress kept intact.')
    } catch {
      setErrorMessage('Could not clear audio recordings.')
      setClearDialogOpen(false)
    } finally {
      setIsClearing(false)
    }
  }

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        aria-label="Upload backup JSON file"
        onChange={(event) => {
          void handleFileChange(event)
        }}
        className="sr-only"
      />

      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="smoked"
            size="sm"
            leftIcon={<Database />}
            className="min-h-control-min"
          >
            Backup
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80">
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-accent">
                Local Backup &amp; Storage
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                JSON backup covers drafts, pins, notes, and test history (not
                audio blobs).
              </p>
            </div>

            <dl className="flex flex-col gap-1.5 rounded-md border border-border-hairline bg-smoke/70 px-3 py-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Last backup</dt>
                <dd className="tabular text-text">
                  {formatBackupDate(lastBackupAt)}
                </dd>
              </div>
              {storageUsage && (
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">Approx. storage</dt>
                  <dd className="tabular text-text">{storageUsage}</dd>
                </div>
              )}
            </dl>

            <div className="flex flex-col gap-2">
              <Button
                variant="smoked"
                size="sm"
                leftIcon={<Download />}
                onClick={() => {
                  void handleExport()
                }}
                className="min-h-control-min w-full justify-start"
              >
                Export backup (JSON)
              </Button>
              <Button
                variant="smoked"
                size="sm"
                leftIcon={<Upload />}
                onClick={() => fileInputRef.current?.click()}
                className="min-h-control-min w-full justify-start"
              >
                Import backup
              </Button>
              <Button
                variant="smoked"
                size="sm"
                leftIcon={<Trash2 />}
                onClick={() => {
                  setPopoverOpen(false)
                  setClearDialogOpen(true)
                }}
                className="min-h-control-min w-full justify-start"
              >
                Clear audio only
              </Button>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-md border border-border-copper bg-match-wash px-3 py-2 text-xs leading-relaxed text-text"
              >
                <AlertCircle
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-accent stroke-[1.75]"
                />
                <span>{errorMessage}</span>
              </div>
            )}

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="text-xs leading-relaxed text-accent"
              >
                {statusMessage}
              </p>
            )}
          </div>
        </PopoverContent>
      </Popover>

      <ImportPreviewDialog
        manifest={pendingManifest}
        open={previewOpen}
        isRestoring={isRestoring}
        onOpenChange={(nextOpen) => {
          setPreviewOpen(nextOpen)
          if (!nextOpen) {
            setPendingManifest(null)
          }
        }}
        onConfirm={(manifest) => {
          void handleConfirmRestore(manifest)
        }}
      />

      <Dialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear audio recordings only?</DialogTitle>
            <DialogDescription>
              This removes all locally recorded voice blobs to free up browser
              space. Your written drafts, pinned phrases, future notes, and
              completed day history stay completely intact.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="smoked"
              size="md"
              disabled={isClearing}
              onClick={() => setClearDialogOpen(false)}
              className="min-h-control-min"
            >
              Cancel
            </Button>
            <Button
              variant="smoked"
              size="md"
              disabled={isClearing}
              onClick={() => {
                void handleClearAudio()
              }}
              className="min-h-control-min border-border-copper"
            >
              {isClearing ? 'Clearing…' : 'Clear audio'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
