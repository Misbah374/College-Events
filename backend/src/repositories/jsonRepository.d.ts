import type { Database } from "../types/index.js";
export declare class JsonRepositoryError extends Error {
    readonly cause?: unknown;
    constructor(message: string, cause?: unknown);
}
export declare const readDatabase: <T extends object = Database>() => Promise<T>;
export declare const writeDatabase: <T extends object>(data: T) => Promise<void>;
export declare const updateDatabase: <T extends object = Database>(updater: (currentData: T) => T | Promise<T>) => Promise<T>;
export declare const jsonRepository: {
    readDatabase: typeof readDatabase;
    writeDatabase: typeof writeDatabase;
    updateDatabase: typeof updateDatabase;
};
//# sourceMappingURL=jsonRepository.d.ts.map