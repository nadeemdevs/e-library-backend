import { Request, Response } from 'express';
import { formatResponse, sendError } from '../utils/responseWrapper';
import { authenticateUser } from '../services/auth.service';

export const login = (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    try {
      const result = authenticateUser(email, password);
      if (!result) {
        return res.status(404).json(sendError('User not found', 404));
      }
      return formatResponse(res, 200, 'Login successful', result);
    } catch (authError) {
      const message = (authError as Error).message;
      if (message === 'Invalid password') {
        return res.status(401).json(sendError('Invalid email or password', 401));
      }
      throw authError; // Rethrow to outer catch
    }

  } catch (error) {
    return res.status(500).json(sendError((error as Error).message, 500));
  }
};
