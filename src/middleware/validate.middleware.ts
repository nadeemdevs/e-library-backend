import { Request, Response, NextFunction } from 'express';
import { ZodObject, ZodError } from 'zod';
import { sendError } from '../utils/responseWrapper';

export const validate = (schema: ZodObject<any, any>) => (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errorMessage = error.issues.map((e) => e.message).join(', ');
      return res.status(400).json(sendError(errorMessage, 400));
    }
    return res.status(500).json(sendError('Internal validation error', 500));
  }
};
