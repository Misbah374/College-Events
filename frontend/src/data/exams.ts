export interface Exam {
  id: string
  date: string // ISO date
  subject: string
  type?: string
}

const EXAMS_BY_YEAR: Record<string, Exam[]> = {
  '1': [
    { id: 'e1', date: '2026-05-12', subject: 'Calculus I', type: 'Final' },
    { id: 'e2', date: '2026-05-18', subject: 'Introduction to Programming', type: 'Final' },
    { id: 'e3', date: '2026-04-22', subject: 'Physics I', type: 'Midterm' },
  ],
  '2': [
    { id: 'e4', date: '2026-05-14', subject: 'Data Structures', type: 'Final' },
    { id: 'e5', date: '2026-04-28', subject: 'Discrete Mathematics', type: 'Final' },
    { id: 'e6', date: '2026-03-30', subject: 'Electronics', type: 'Midterm' },
  ],
  '3': [
    { id: 'e7', date: '2026-05-20', subject: 'Operating Systems', type: 'Final' },
    { id: 'e8', date: '2026-05-25', subject: 'Databases', type: 'Final' },
    { id: 'e9', date: '2026-04-10', subject: 'Computer Networks', type: 'Midterm' },
  ],
  '4': [
    { id: 'e10', date: '2026-05-22', subject: 'Software Engineering', type: 'Final' },
    { id: 'e11', date: '2026-05-27', subject: 'Project Viva', type: 'Viva' },
    { id: 'e12', date: '2026-04-15', subject: 'Advanced Algorithms', type: 'Midterm' },
  ],
}

export function getExamsForYear(year: number) {
  const key = String(year)
  const exams = EXAMS_BY_YEAR[key] || []
  // sort by date ascending
  return exams.slice().sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

export default EXAMS_BY_YEAR
