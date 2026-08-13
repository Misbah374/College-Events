import type { Request, Response } from "express";

import {
  isAuthServiceError,
  loginUser,
  registerUser,
} from "../services/authService.js";
import type { LoginInput, RegisterInput } from "../types/index.js";

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = req.body as Partial<RegisterInput>;

    const user = await registerUser({
      name: payload.name ?? "",
      email: payload.email ?? "",
      password: payload.password ?? "",
      year: payload.year as number,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      user,
    });
  } catch (error) {
    if (isAuthServiceError(error)) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
      return;
    }

    throw error;
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = req.body as Partial<LoginInput>;

    const { token, user } = await loginUser({
      email: payload.email ?? "",
      password: payload.password ?? "",
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    if (isAuthServiceError(error)) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
      return;
    }

    throw error;
  }
};

export const me = (req: Request, res: Response): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
    return;
  }

  res.status(200).json({
    success: true,
    user: req.user,
  });
};
