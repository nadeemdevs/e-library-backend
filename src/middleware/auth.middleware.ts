import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../types';

export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const parts = authHeader.split(' ');
    if (parts.length !== 2) {
      return res.sendStatus(401);
    }
    const token = parts[1];

    if (!token) {
      return res.sendStatus(401);
    }

    jwt.verify(token, (process.env.JWT_SECRET as string) || 'supersecretkey', (err, user) => {
      if (err) {
        console.error('JWT Verification Error:', err);
        return res.sendStatus(403);
      }

      req.user = user as User;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

export const authorizeRole = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user && roles.includes(req.user.role)) {
      next();
    } else {
      res.sendStatus(403);
    }
  };
};
