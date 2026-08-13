import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import type { AuthIdentity } from "../types/index.js";

const getJwtSecret = (): string | null => {
  const secret = process.env.JWT_SECRET;
  return secret && secret.trim().length > 0 ? secret : null;
};

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
    return;
  }

  const token = authHeader.slice("Bearer ".length).trim();
  const secret = getJwtSecret();

  if (!secret || !token) {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret);

    if (
      !decoded ||
      typeof decoded !== "object" ||
      !("userId" in decoded) ||
      !("role" in decoded) ||
      !("clubId" in decoded)
    ) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const identity = decoded as AuthIdentity;

    req.user = {
      userId: identity.userId,
      role: identity.role,
      clubId: identity.clubId,
    };

    next();
  } catch (error) {
    const isExpiredToken =
      typeof error === "object" && error !== null && "name" in error && error.name === "TokenExpiredError";
    const message = isExpiredToken ? "Token expired" : "Unauthorized";

    res.status(401).json({
      success: false,
      message,
    });
  }
};
