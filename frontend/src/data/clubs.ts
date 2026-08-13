export interface Club {
  id: string
  name: string
  description?: string
}

export const CLUBS: Club[] = [
  { id: 'acm', name: 'ACM', description: 'Association for Computing Machinery — tech talks and workshops.' },
  { id: 'minerva', name: 'Minerva', description: 'Literature and arts society with readings and performances.' },
  { id: 'robotics', name: 'Robotics Club', description: 'Build robots and compete in challenges.' },
  { id: 'coding', name: 'Coding Club', description: 'Peer-led coding sessions and hack nights.' },
]

export default CLUBS
