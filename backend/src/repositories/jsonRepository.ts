import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { Database } from "../types/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbFilePath = path.resolve(__dirname, "../../data/db.json");

export class JsonRepositoryError extends Error {
  public readonly cause?: unknown;

  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = "JsonRepositoryError";
    this.cause = cause;
  }
}

export const readDatabase = async <T extends object = Database>(): Promise<T> => {
  let fileContent: string;

  try {
    fileContent = await fs.readFile(dbFilePath, "utf-8");
  } catch (error) {
    throw new JsonRepositoryError(
      `Failed to read database file at ${dbFilePath}`,
      error,
    );
  }

  try {
    return JSON.parse(fileContent) as T;
  } catch (error) {
    throw new JsonRepositoryError("Failed to parse database JSON content", error);
  }
};

export const writeDatabase = async <T extends object>(data: T): Promise<void> => {
  const serializedData = JSON.stringify(data, null, 2);

  try {
    await fs.writeFile(dbFilePath, `${serializedData}\n`, "utf-8");
  } catch (error) {
    throw new JsonRepositoryError(
      `Failed to write database file at ${dbFilePath}`,
      error,
    );
  }
};

export const updateDatabase = async <T extends object = Database>(
  updater: (currentData: T) => T | Promise<T>,
): Promise<T> => {
  const currentData = await readDatabase<T>();
  const nextData = await updater(currentData);

  await writeDatabase(nextData);
  return nextData;
};

export const jsonRepository = {
  readDatabase,
  writeDatabase,
  updateDatabase,
};