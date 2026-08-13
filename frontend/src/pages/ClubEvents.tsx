import { useMemo, useState } from 'react'
import { CLUBS } from '../data/clubs'
import { getEventsByClub, createEvent, updateEvent, deleteEvent } from '../data/eventsStore'
import type { EventItem } from '../data/eventsStore'
import EventCard from '../components/EventCard'
import EventForm from '../components/EventForm'
import { useAuth } from '../auth/AuthProvider'

export default function ClubEvents({ onNavigate, route }: { onNavigate: (to: string)=>void, route: string }){
  const clubId = route.split('/')[2]
  const club = CLUBS.find(c=>c.id===clubId)
  const { user } = useAuth()
  const [events, setEvents] = useState<EventItem[]>(()=> getEventsByClub(clubId))
  const [editing, setEditing] = useState<EventItem|undefined>(undefined)
  const [showForm, setShowForm] = useState(false)

  const canManage = useMemo(()=>{
    if(!user) return false
    if(user.role === 'college_admin') return true
    if(user.role === 'president_of_club' && user.club === club?.name) return true
    return false
  },[user,club])

  const refresh = ()=> setEvents(getEventsByClub(clubId))

  const handleCreate = ()=>{
    setEditing(undefined)
    setShowForm(true)
  }

  const handleEdit = (id:string)=>{
    const ev = getEventsByClub(clubId).find(e=>e.id===id)
    if(ev){ setEditing(ev); setShowForm(true) }
  }

  const handleDelete = (id:string)=>{
    if(!confirm('Delete this event?')) return
    deleteEvent(id)
    refresh()
  }

  const handleSave = (data: any)=>{
    if(data.id){ updateEvent(data.id, data); }
    else { 
      // enforce club association for presidents
      const payload = { ...data, clubId: (user?.role==='president_of_club' ? (user.club && CLUBS.find(c=>c.name===user.club)?.id) || clubId : data.clubId) }
      createEvent(payload)
    }
    setShowForm(false)
    refresh()
  }

  return (
    <div style={{padding:20}}>
      <button className="btn" onClick={()=>onNavigate('/portal')}>Back</button>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
        <div>
          <h2>{club?.name || 'Club'}</h2>
          <p className="muted">{club?.description}</p>
        </div>
        <div>
          {canManage && <button className="btn primary" onClick={handleCreate}>Create Event</button>}
        </div>
      </header>

      <section style={{marginTop:12}}>
        {events.length===0 && <div className="muted">No events for this club.</div>}
        <div className="club-list" style={{marginTop:8}}>
          {events.map(e=> (
            <EventCard key={e.id} event={e} onOpen={(id)=>onNavigate(`/club/${clubId}/event/${id}`)} canManage={canManage} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      </section>

      {showForm && <EventForm initial={editing} onCancel={()=>setShowForm(false)} onSave={handleSave} isAdmin={user?.role==='college_admin'} fixedClubId={user?.role==='president_of_club' ? CLUBS.find(c=>c.name===user?.club)?.id : undefined} />}
    </div>
  )
}
