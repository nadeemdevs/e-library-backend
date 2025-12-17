import { Response } from 'express';

// Define MESSAGE constants
export const MESSAGE = {
  INTERNAL_SERVER_ERROR: 'Internal Server Error',
};

// Existing formatResponse (Updated to align with new request if needed, but keeping as is for now unless asked)
// Actually, to be consistent, maybe formatResponse should return status: true?
// The user previously said "{message, status, data}"
// formatResponse currently returns status: 'success' or 'error'.
// sendError returns status: false.
// I will leave formatResponse as is for now since user didn't complain about it, but strictly implementing sendError as requested.

export const formatResponse = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T
): Response => {
  const status = statusCode >= 200 && statusCode < 300; 
  
  const responseBody = {
    status: status ? 'success' : 'error', 
    message,
    data: data || null,
  };

  return res.status(statusCode).json(responseBody);
};

export const sendError = (
  message = MESSAGE.INTERNAL_SERVER_ERROR,
  statusCode = 500,
  data: any = {}
) => {
  if (typeof message !== "string") {
    throw new Error("Invalid message type: expected a string.");
  }

  if (typeof statusCode !== "number" || statusCode < 400 || statusCode > 599) {
    throw new Error(
      "Invalid statusCode: expected a number between 400 and 599."
    );
  }

  if (data !== null && typeof data !== "object") {
    throw new Error("Invalid data type: expected an object.");
  }

  return {
    message,
    status: false,
    statusCode,
    ...(data && Object.keys(data).length > 0 && { data }),
  };
};
