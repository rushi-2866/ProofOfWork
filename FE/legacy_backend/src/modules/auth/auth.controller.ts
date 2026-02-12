
/**
 * Industry-standard controller for Auth
 */
import { Request, Response, NextFunction } from 'express';

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Logic: 1. Validate req.body, 2. Check user in DB, 3. Verify Pass, 4. Sign JWT
    // Use any cast to resolve status method not being found on Response type
    (res as any).status(200).json({ token: 'mock-jwt-token', user: {} });
  } catch (error) {
    next(error);
  }
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Logic: 1. Validate, 2. Hash Pass, 3. Save User
    // Use any cast to resolve status method not being found on Response type
    (res as any).status(201).json({ message: 'User created' });
  } catch (error) {
    next(error);
  }
};
