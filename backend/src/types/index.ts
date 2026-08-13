export type UserRole = "member" | "president_of_club" | "college_admin";

export interface AuthIdentity {
  userId: string;
  role: UserRole;
  clubId: string | null;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  year: number;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  year: number | null;
  clubId: string | null;
}

export type PublicUser = Omit<User, "password">;

export interface Club {
  id: string;
  name: string;
  description: string;
  presidentId: string | null;
}

export interface Event {
  id: string;
  clubId: string;
  title: string;
  date: string;
  description: string;
  registrationStart: string;
  registrationEnd: string;
  registrationUrl: string;
}

export interface Exam {
  id: string;
  year: number;
  subject: string;
  date: string;
  type: string;
}

export interface Database {
  users: User[];
  clubs: Club[];
  events: Event[];
  exams: Exam[];
}