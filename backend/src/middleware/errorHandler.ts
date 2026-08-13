import type { NextFunction, Request, Response } from "express";

export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (req.path.startsWith("/api")) {
    res.status(404).json({
      success: false,
      message: "Route not found",
    });
    return;
  }

  res.status(404).json({
    success: false,
    message: "Route not found",
  });
};

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  console.error("Unhandled server error:", error);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};