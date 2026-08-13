import type { AuthIdentity } from "./index.js";

declare global {
  namespace Express {
    interface Request {
      user?: AuthIdentity;
    }
  }
}

export {};
