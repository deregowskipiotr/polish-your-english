import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { DAYS_CONTENT, getDayContent } from '@/content'
import { ArchiveDayView } from '@/features/archive'
import { BackupMenu } from '@/features/backup'
import { JourneyView } from '@/features/journey'
import { SessionView } from '@/features/session'
import { useHashRoute } from '@/hooks/useHashRoute'
import { useAppStore } from '@/state/appStore'

const App = () => {
  const progress = useAppStore((state) => state.progress)
  const isHydrated = useAppStore((state) => state.isHydrated)
  const hydrate = useAppStore((state) => state.hydrate)
  const refresh = useAppStore((state) => state.refresh)

  useEffect(() => {
    void hydrate()
  }, [hydrate])

  const { route, navigate } = useHashRoute(progress, isHydrated)

  const routeKey =
    route.name === 'journey'
      ? 'journey'
      : route.name === 'day'
        ? `day-${route.dayId}-${route.stage}`
        : `archive-${route.dayId}-${route.tab}`

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [routeKey])

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted">
        Loading Polish your English…
      </div>
    )
  }

  const activeDayContent =
    route.name === 'day' ? getDayContent(route.dayId) : undefined
  const archiveDayContent =
    route.name === 'archive' ? getDayContent(route.dayId) : undefined

  return (
    <MotionConfig reducedMotion="user">
      {route.name === 'day' && activeDayContent ? (
        <SessionView
          dayId={route.dayId}
          stage={route.stage}
          content={activeDayContent}
          onBackToJourney={() => navigate({ name: 'journey' })}
          onNavigateStage={(stage) =>
            navigate({ name: 'day', dayId: route.dayId, stage })
          }
          onStartDay={(dayId, stage) => navigate({ name: 'day', dayId, stage })}
        />
      ) : route.name === 'archive' && archiveDayContent ? (
        <ArchiveDayView
          dayId={route.dayId}
          tab={route.tab}
          content={archiveDayContent}
          onChangeTab={(tab) =>
            navigate({ name: 'archive', dayId: route.dayId, tab })
          }
          onBackToJourney={() => navigate({ name: 'journey' })}
        />
      ) : (
        <JourneyView
          days={DAYS_CONTENT}
          progress={progress}
          onStartDay={(dayId, stage) => navigate({ name: 'day', dayId, stage })}
          onOpenArchive={(dayId) =>
            navigate({ name: 'archive', dayId, tab: 'compare' })
          }
          backupSlot={
            <BackupMenu
              onProgressRestored={() => {
                void refresh()
              }}
            />
          }
        />
      )}
    </MotionConfig>
  )
}

export default App
