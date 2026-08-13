// React import not required with new JSX transform
import { getEventById } from '../data/eventsStore'
import { CLUBS } from '../data/clubs'
// useAuth not needed here

export default function EventDetails({ onNavigate, route }: { onNavigate: (to:string)=>void, route: string }){
  const parts = route.split('/')
  const clubId = parts[2]
  const eventId = parts[4]
  const ev = getEventById(eventId)
  const club = CLUBS.find(c=>c.id===clubId)
  // user currently not needed here

  if(!ev) return (
    <div style={{padding:20}}>
      <button className="btn" onClick={()=>onNavigate(`/club/${clubId}`)}>Back</button>
      <div className="muted">Event not found</div>
    </div>
  )

  const now = new Date()
  const start = ev.registrationStart ? new Date(ev.registrationStart) : null
  const end = ev.registrationEnd ? new Date(ev.registrationEnd) : null
  let status = 'Upcoming'
  if(start && now < start) status = 'Upcoming'
  else if(start && end && now >= start && now <= end) status = 'Registration Open'
  else if(end && now > end) status = 'Registration Closed'

  return (
    <div style={{padding:20}}>
      <button className="btn" onClick={()=>onNavigate(`/club/${clubId}`)}>Back</button>
      <header style={{marginTop:12}}>
        <h2>{ev.title}</h2>
        <div className="muted">Organized by {club?.name}</div>
        <div className="muted">Date: {new Date(ev.date).toLocaleDateString()}</div>
      </header>

      <article style={{marginTop:12}}>
        <p>{ev.description}</p>
        <p className="muted">Registration: {ev.registrationStart ? new Date(ev.registrationStart).toLocaleDateString() : '—'} — {ev.registrationEnd ? new Date(ev.registrationEnd).toLocaleDateString() : '—'}</p>
        <p className="muted">Status: {status}</p>
        {ev.registrationUrl && <p><a href={ev.registrationUrl} target="_blank" rel="noreferrer">Open registration link</a></p>}
        {ev.registrationUrl && <button className="btn primary" onClick={()=> window.open(ev.registrationUrl, '_blank')}>Register</button>}
      </article>
    </div>
  )
}
