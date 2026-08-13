// import { Club } from './clubs'

export interface EventItem {
  id: string
  clubId: string
  title: string
  date: string // ISO
  description?: string
  registrationStart?: string
  registrationEnd?: string
  registrationUrl?: string
}

const KEY = 'mock_events_v1'

const SAMPLE: EventItem[] = [
  {
    id: 'ev1', clubId: 'acm', title: 'ACM Hack Night', date: '2026-04-20', description: 'Come build projects and collaborate.', registrationStart: '2026-03-20', registrationEnd: '2026-04-18', registrationUrl: 'https://example.com/acm/hacknight'
  },
  {
    id: 'ev2', clubId: 'acm', title: 'AI Workshop', date: '2026-05-05', description: 'Intro to ML tools and projects.', registrationStart: '2026-04-01', registrationEnd: '2026-05-02', registrationUrl: 'https://example.com/acm/ai'
  },
  {
    id: 'ev3', clubId: 'minerva', title: 'Poetry Open Mic', date: '2026-04-25', description: 'Share your poems and enjoy coffee.', registrationStart: '2026-04-01', registrationEnd: '2026-04-24', registrationUrl: 'https://example.com/minerva/poetry'
  },
  {
    id: 'ev4', clubId: 'robotics', title: 'Robotics Workshop', date: '2026-04-30', description: 'Hands-on session on motors and sensors.', registrationStart: '2026-03-25', registrationEnd: '2026-04-28', registrationUrl: 'https://example.com/robotics/ws'
  },
  {
    id: 'ev5', clubId: 'robotics', title: 'Intercollege Challenge', date: '2026-06-10', description: 'Competition with prizes.', registrationStart: '2026-05-01', registrationEnd: '2026-06-05', registrationUrl: 'https://example.com/robotics/comp'
  },
  {
    id: 'ev6', clubId: 'coding', title: 'Weekly Pair Programming', date: '2026-04-18', description: 'Pair up and solve problems.', registrationStart: '2026-04-01', registrationEnd: '2026-04-17', registrationUrl: 'https://example.com/coding/pair'
  },
]

function readStore(): EventItem[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SAMPLE))
    return SAMPLE.slice()
  }
  try {
    return JSON.parse(raw) as EventItem[]
  } catch {
    localStorage.setItem(KEY, JSON.stringify(SAMPLE))
    return SAMPLE.slice()
  }
}

function writeStore(items: EventItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items))
}

export function getAllEvents() {
  return readStore()
}

export function getEventsByClub(clubId: string) {
  return readStore().filter(e => e.clubId === clubId).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export function getEventById(id: string) {
  return readStore().find(e => e.id === id) || null
}

export function createEvent(data: Omit<EventItem, 'id'>) {
  const items = readStore()
  const id = 'ev' + Math.random().toString(36).slice(2,9)
  const newItem: EventItem = { id, ...data }
  items.push(newItem)
  writeStore(items)
  return newItem
}

export function updateEvent(id: string, patch: Partial<EventItem>) {
  const items = readStore()
  const idx = items.findIndex(e => e.id === id)
  if (idx === -1) return null
  items[idx] = { ...items[idx], ...patch }
  writeStore(items)
  return items[idx]
}

export function deleteEvent(id: string) {
  const items = readStore()
  const out = items.filter(e => e.id !== id)
  writeStore(out)
  return true
}

export default {
  getAllEvents, getEventsByClub, getEventById, createEvent, updateEvent, deleteEvent
}
