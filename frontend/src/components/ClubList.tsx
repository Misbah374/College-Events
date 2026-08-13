// React import not required with new JSX transform
// import { User } from '../auth/AuthProvider'

const MOCK_CLUBS = [
  { id: 'c1', name: 'Robotics Club', desc: 'Robots, competitions, and hands-on projects.', president: 'Bob President' },
  { id: 'c2', name: 'Literature Society', desc: 'Readings, open-mics, and discussions.', president: 'Dana Lee' },
  { id: 'c3', name: 'AI & ML Club', desc: 'Workshops and collaborative projects.', president: 'Evan Kim' },
]

export default function ClubList({ onSelect }: { onSelect: (id: string)=>void }) {
  return (
    <div className="club-list">
      {MOCK_CLUBS.map((c) => (
        <article key={c.id} className="club-card" style={{cursor:'pointer'}} onClick={()=>onSelect(c.id)}>
          <div className="club-main">
            <h3>{c.name}</h3>
            <p className="muted">{c.desc}</p>
          </div>
          <div className="club-meta">
            <div className="muted">President</div>
            <div>{c.president}</div>
          </div>
        </article>
      ))}
    </div>
  )
}
