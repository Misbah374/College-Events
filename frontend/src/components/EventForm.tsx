import { useEffect, useState } from 'react'
import type { EventItem } from '../data/eventsStore'
import { CLUBS } from '../data/clubs'

export default function EventForm({
  initial,
  onCancel,
  onSave,
  isAdmin,
  fixedClubId,
}: {
  initial?: Partial<EventItem>
  onCancel: ()=>void
  onSave: (data: Omit<EventItem,'id'>|EventItem)=>void
  isAdmin?: boolean
  fixedClubId?: string
}){
  const [title,setTitle] = useState(initial?.title||'')
  const [date,setDate] = useState(initial?.date||'')
  const [description,setDescription] = useState(initial?.description||'')
  const [registrationStart,setRegistrationStart] = useState(initial?.registrationStart||'')
  const [registrationEnd,setRegistrationEnd] = useState(initial?.registrationEnd||'')
  const [registrationUrl,setRegistrationUrl] = useState(initial?.registrationUrl||'')
  const [clubId,setClubId] = useState(initial?.clubId||fixedClubId||CLUBS[0].id)
  const [error,setError] = useState<string|null>(null)

  useEffect(()=>{
    setError(null)
  },[title,date,registrationStart,registrationEnd,registrationUrl])

  const validateUrl = (u: string) => {
    try{ new URL(u); return true }catch{return false}
  }

  const submit = (e?:React.FormEvent)=>{
    e?.preventDefault()
    if(!title || !date) { setError('Title and date are required'); return }
    if(registrationStart && registrationEnd && new Date(registrationEnd) < new Date(registrationStart)){ setError('Registration end cannot be before start'); return }
    if(registrationUrl && !validateUrl(registrationUrl)){ setError('Registration URL is not a valid URL'); return }
    const payload: any = { clubId, title, date, description, registrationStart, registrationEnd, registrationUrl }
    if(initial?.id) payload.id = initial.id
    onSave(payload)
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{initial?.id ? 'Edit Event' : 'Create Event'}</h3>
        <form onSubmit={submit} className="auth-form">
          <label>Title<input value={title} onChange={(e)=>setTitle(e.target.value)} required /></label>
          <label>Date<input type="date" value={date} onChange={(e)=>setDate(e.target.value)} required /></label>
          <label>Description<textarea value={description} onChange={(e)=>setDescription(e.target.value)} /></label>
          <label>Registration start<input type="date" value={registrationStart} onChange={(e)=>setRegistrationStart(e.target.value)} /></label>
          <label>Registration end<input type="date" value={registrationEnd} onChange={(e)=>setRegistrationEnd(e.target.value)} /></label>
          <label>Registration URL<input value={registrationUrl} onChange={(e)=>setRegistrationUrl(e.target.value)} /></label>
          {isAdmin && (
            <label>
              Club
              <select value={clubId} onChange={(e)=>setClubId(e.target.value)}>
                {CLUBS.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
          )}
          {error && <div className="form-error">{error}</div>}
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:8}}>
            <button type="button" className="btn" onClick={onCancel}>Cancel</button>
            <button className="btn primary" type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
