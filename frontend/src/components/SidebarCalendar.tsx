// React import not required with new JSX transform
import { useAuth } from '../auth/AuthProvider'
import { getExamsForYear } from '../data/exams'

function ExamRow({ exam }: { exam: { date: string; subject: string; type?: string } }) {
  const d = new Date(exam.date)
  const dateLabel = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  return (
    <div className="exam-item">
      <div className="exam-date">{dateLabel}</div>
      <div className="exam-info">
        <div className="exam-subject">{exam.subject}</div>
        {exam.type && <div className="muted small">{exam.type}</div>}
      </div>
    </div>
  )
}

export default function SidebarCalendar() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="sidebar-calendar">
        <div className="cal-header">
          <div className="cal-month">Examinations</div>
          <div className="cal-sub muted">Sign in to view</div>
        </div>
        <div className="cal-empty muted">Please sign in to see your academic exams.</div>
      </div>
    )
  }

  const yearNum = parseInt(String(user.year), 10)
  const exams = Number.isFinite(yearNum) ? getExamsForYear(yearNum) : []

  return (
    <div className="sidebar-calendar" aria-live="polite">
      <div className="cal-header">
        <div className="cal-month">Examinations</div>
        <div className="cal-sub muted">Year {yearNum || '—'}</div>
      </div>

      {exams.length === 0 ? (
        <div className="cal-empty muted">No exam dates scheduled for your year.</div>
      ) : (
        <div className="exam-list">
          {exams.map((e) => (
            <ExamRow key={e.id} exam={e} />
          ))}
        </div>
      )}
    </div>
  )
}
