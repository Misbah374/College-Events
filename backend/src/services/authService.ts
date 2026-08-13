import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { readDatabase, writeDatabase } from "../repositories/jsonRepository.js";
import type {
  AuthIdentity,
  Database,
  LoginInput,
  PublicUser,
  RegisterInput,
  User,
} from "../types/index.js";

const SALT_ROUNDS = 10;
const BCRYPT_PREFIX = "$2";

class AuthServiceError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = "AuthServiceError";
    this.statusCode = statusCode;
  }
}

const ensureJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new AuthServiceError("Invalid request", 400);
  }

  return secret;
};

const toPublicUser = (user: User): PublicUser => {
  const { password: _password, ...publicUser } = user;
  return publicUser;
};

const generateUserId = (users: User[]): string => {
  const max = users.reduce((acc, user) => {
    const match = /^user-(\d+)$/.exec(user.id);
    if (!match) {
      return acc;
    }

    const numericId = Number(match[1]);
    return Number.isNaN(numericId) ? acc : Math.max(acc, numericId);
  }, 0);

  return `user-${String(max + 1).padStart(3, "0")}`;
};

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isValidYear = (year: number): boolean => [1, 2, 3, 4].includes(year);

const isLikelyBcryptHash = (value: string): boolean => value.startsWith(BCRYPT_PREFIX);

export const migrateDemoUserPasswords = async (): Promise<void> => {
  const db = await readDatabase<Database>();
  let changed = false;

  for (const user of db.users) {
    if (!isLikelyBcryptHash(user.password)) {
      user.password = await bcrypt.hash(user.password, SALT_ROUNDS);
      changed = true;
    }
  }

  if (changed) {
    await writeDatabase(db);
  }
};

export const registerUser = async (input: RegisterInput): Promise<PublicUser> => {
  const name = input.name?.trim();
  const email = normalizeEmail(input.email ?? "");
  const password = input.password;
  const year = input.year;

  if (!name || !email || !password || !Number.isInteger(year) || !isValidYear(year)) {
    throw new AuthServiceError("Invalid request", 400);
  }

  if (!isValidEmail(email)) {
    throw new AuthServiceError("Invalid request", 400);
  }

  const db = await readDatabase<Database>();

  const existing = db.users.find((user) => normalizeEmail(user.email) === email);
  if (existing) {
    throw new AuthServiceError("Email already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const newUser: User = {
    id: generateUserId(db.users),
    name,
    email,
    password: hashedPassword,
    role: "member",
    year,
    clubId: null,
  };

  db.users.push(newUser);
  await writeDatabase(db);

  return toPublicUser(newUser);
};

export const loginUser = async (
  input: LoginInput,
): Promise<{ token: string; user: PublicUser }> => {
  const email = normalizeEmail(input.email ?? "");
  const password = input.password;

  if (!email || !password) {
    throw new AuthServiceError("Invalid request", 400);
  }

  const db = await readDatabase<Database>();
  const user = db.users.find((candidate) => normalizeEmail(candidate.email) === email);

  if (!user) {
    throw new AuthServiceError("Invalid email or password", 401);
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    throw new AuthServiceError("Invalid email or password", 401);
  }

  const jwtSecret = ensureJwtSecret();

  const payload: AuthIdentity = {
    userId: user.id,
    role: user.role,
    clubId: user.clubId,
  };

  const token = jwt.sign(payload, jwtSecret, { expiresIn: "1h" });

  return {
    token,
    user: toPublicUser(user),
  };
};

export const isAuthServiceError = (error: unknown): error is AuthServiceError =>
  error instanceof AuthServiceError;
