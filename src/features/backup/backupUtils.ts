import { BackupManifestSchema, type BackupManifest, type DayProgress } from '@/domain'

export function createBackupManifest(
  progress: ReadonlyArray<DayProgress>,
  exportedAt = new Date().toISOString(),
): BackupManifest {
  return BackupManifestSchema.parse({
    version: 1,
    exportedAt,
    progress: [...progress].sort((a, b) => a.dayId - b.dayId),
  })
}

export function downloadBackupJson(manifest: BackupManifest): void {
  const dateStamp = manifest.exportedAt.slice(0, 10)
  const blob = new Blob([JSON.stringify(manifest, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `polish-your-english-backup-${dateStamp}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export type BackupParseResult =
  | { ok: true; manifest: BackupManifest }
  | { ok: false; error: string }

export function parseAndValidateBackupJson(rawText: string): BackupParseResult {
  let decoded: unknown
  try {
    decoded = JSON.parse(rawText)
  } catch {
    return {
      ok: false,
      error: 'That file is not valid JSON. Choose an unmodified backup export.',
    }
  }

  const parsed = BackupManifestSchema.safeParse(decoded)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    const detail = firstIssue
      ? `${firstIssue.path.join('.') || 'manifest'}: ${firstIssue.message}`
      : 'Schema mismatch.'
    return {
      ok: false,
      error: `Invalid backup file (${detail}). Existing progress was not changed.`,
    }
  }

  return { ok: true, manifest: parsed.data }
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 KB'
  }
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatBackupDate(iso?: string | null): string {
  if (!iso) return 'Never'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Unknown'
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
