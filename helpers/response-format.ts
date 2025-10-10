import { Response } from 'express';
import { CreateUserDto } from "../src/auth/auth.validator";

export const response = {
  ok: <T>(res: Response, message: Record<string,string | CreateUserDto>, data?: T) =>
    res.status(200).json({ success: true, message, data }),

  created: <T>(res: Response, message: string, data?: T) =>
    res.status(201).json({ success: true, message, data }),

  badRequest: (res: Response, message: string) =>
    res.status(400).json({ success: false, message }),

  unauthorized: (res: Response, message: string) =>
    res.status(401).json({ success: false, message }),

  notFound: (res: Response, message: string) =>
    res.status(404).json({ success: false, message }),

  serverError: (res: Response, error: any): Response => {
    const message = error instanceof Error ? error.message : String(error);
    return res.status(500).json({ success: false, message });
  }

};