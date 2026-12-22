import type { BackupManifest } from '@/domain'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/ui'
import { formatBackupDate } from './backupUtils'

export interface ImportPreviewDialogProps {
  manifest: BackupManifest | null
  open: boolean
  isRestoring?: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (manifest: BackupManifest) => void
}

export function ImportPreviewDialog({
  manifest,
  open,
  isRestoring = false,
  onOpenChange,
  onConfirm,
}: ImportPreviewDialogProps) {
  const completedDays =
    manifest?.progress.filter((item) => item.status === 'passed').length ?? 0
  const totalRecords = manifest?.progress.length ?? 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Restore progress backup?</DialogTitle>
          <DialogDescription>
            Review this backup summary before replacing your stored drafts,
            pinned phrases, notes, and test history. Audio recordings stay
            untouched.
          </DialogDescription>
        </DialogHeader>

        {manifest && (
          <dl className="mt-4 grid grid-cols-1 gap-2 rounded-md border border-border-hairline bg-smoke/70 p-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Exported</dt>
              <dd className="tabular font-medium text-text">
                {formatBackupDate(manifest.exportedAt)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Completed days</dt>
              <dd className="tabular font-medium text-accent">
                {completedDays}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted">Day records in file</dt>
              <dd className="tabular font-medium text-text">{totalRecords}</dd>
            </div>
          </dl>
        )}

        <DialogFooter>
          <Button
            variant="smoked"
            size="md"
            disabled={isRestoring}
            onClick={() => onOpenChange(false)}
            className="min-h-control-min"
          >
            Cancel
          </Button>
          <Button
            variant="smoked"
            size="md"
            disabled={!manifest || isRestoring}
            onClick={() => {
              if (manifest) onConfirm(manifest)
            }}
            className="min-h-control-min border-border-copper"
          >
            {isRestoring ? 'Restoring…' : 'Restore backup'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
