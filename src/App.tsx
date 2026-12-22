import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { day01 } from '@/content/day-01'
import { day02 } from '@/content/day-02'
import { JourneyView } from '@/features/journey'
import { SessionView } from '@/features/session'
import { useHashRoute } from '@/hooks/useHashRoute'
import { useAppStore } from '@/state/appStore'

const SEED_DAYS = [day01, day02]

const App = () => {
  const progress = useAppStore((state) => state.progress)
  const isHydrated = useAppStore((state) => state.isHydrated)
  const hydrate = useAppStore((state) => state.hydrate)

  useEffect(() => {
    void hydrate()
  }, [hydrate])

  const { route, navigate } = useHashRoute(progress, isHydrated)

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted">
        Loading Second Take…
      </div>
    )
  }

  const activeDayContent =
    route.name === 'day'
      ? SEED_DAYS.find((day) => day.dayId === route.dayId)
      : undefined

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
      ) : (
        <JourneyView
          days={SEED_DAYS}
          progress={progress}
          onStartDay={(dayId, stage) => navigate({ name: 'day', dayId, stage })}
          onOpenArchive={(dayId) =>
            navigate({ name: 'archive', dayId, tab: 'compare' })
          }
        />
      )}
    </MotionConfig>
  )
}

export default App
