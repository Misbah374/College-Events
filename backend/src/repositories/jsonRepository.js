"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jsonRepository = exports.updateDatabase = exports.writeDatabase = exports.readDatabase = exports.JsonRepositoryError = void 0;
const node_fs_1 = require("node:fs");
const node_path_1 = __importDefault(require("node:path"));
const node_url_1 = require("node:url");
const __filename = (0, node_url_1.fileURLToPath)(import.meta.url);
const __dirname = node_path_1.default.dirname(__filename);
const dbFilePath = node_path_1.default.resolve(__dirname, "../../data/db.json");
class JsonRepositoryError extends Error {
    cause;
    constructor(message, cause) {
        super(message);
        this.name = "JsonRepositoryError";
        this.cause = cause;
    }
}
exports.JsonRepositoryError = JsonRepositoryError;
const readDatabase = async () => {
    let fileContent;
    try {
        fileContent = await node_fs_1.promises.readFile(dbFilePath, "utf-8");
    }
    catch (error) {
        throw new JsonRepositoryError(`Failed to read database file at ${dbFilePath}`, error);
    }
    try {
        return JSON.parse(fileContent);
    }
    catch (error) {
        throw new JsonRepositoryError("Failed to parse database JSON content", error);
    }
};
exports.readDatabase = readDatabase;
const writeDatabase = async (data) => {
    const serializedData = JSON.stringify(data, null, 2);
    try {
        await node_fs_1.promises.writeFile(dbFilePath, `${serializedData}\n`, "utf-8");
    }
    catch (error) {
        throw new JsonRepositoryError(`Failed to write database file at ${dbFilePath}`, error);
    }
};
exports.writeDatabase = writeDatabase;
const updateDatabase = async (updater) => {
    const currentData = await (0, exports.readDatabase)();
    const nextData = await updater(currentData);
    await (0, exports.writeDatabase)(nextData);
    return nextData;
};
exports.updateDatabase = updateDatabase;
exports.jsonRepository = {
    readDatabase: exports.readDatabase,
    writeDatabase: exports.writeDatabase,
    updateDatabase: exports.updateDatabase,
};
//# sourceMappingURL=jsonRepository.js.map