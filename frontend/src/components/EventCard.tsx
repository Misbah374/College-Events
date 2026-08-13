import type { EventItem } from '../data/eventsStore'

function registrationStatus(e: EventItem) {
  const now = new Date()
  const start = e.registrationStart ? new Date(e.registrationStart) : null
  const end = e.registrationEnd ? new Date(e.registrationEnd) : null
  if (start && now < start) return 'Upcoming'
  if (start && end && now >= start && now <= end) return 'Registration Open'
  if (end && now > end) return 'Registration Closed'
  return 'Upcoming'
}

export default function EventCard({ event, onOpen, canManage, onEdit, onDelete }: { event: EventItem, onOpen: (id:string)=>void, canManage?:boolean, onEdit?: (id:string)=>void, onDelete?: (id:string)=>void }){
  const status = registrationStatus(event)
  return (
    <article className="club-card event-card">
      <div>
        <h3 style={{margin:0}}>{event.title}</h3>
        <div className="muted">{new Date(event.date).toLocaleDateString()}</div>
        <p className="muted" style={{marginTop:6}}>{event.description}</p>
        <div className="muted small">Registration: {event.registrationStart ? new Date(event.registrationStart).toLocaleDateString() : '—'} — {event.registrationEnd ? new Date(event.registrationEnd).toLocaleDateString() : '—'}</div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:8,alignItems:'flex-end'}}>
        <div className="muted">{status}</div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" onClick={()=>onOpen(event.id)}>View</button>
          {canManage && <button className="btn" onClick={()=>onEdit && onEdit(event.id)}>Edit</button>}
          {canManage && <button className="btn" onClick={()=>onDelete && onDelete(event.id)}>Delete</button>}
        </div>
      </div>
    </article>
  )
}
