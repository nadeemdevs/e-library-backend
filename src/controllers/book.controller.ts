import { Request, Response } from 'express';
import { readCSV, appendToCSV, writeCSV } from '../utils/csvHandler';
import path from 'path';

const REGULAR_USER_CSV = path.join(__dirname, '../../data/regularUser.csv');
const ADMIN_USER_CSV = path.join(__dirname, '../../data/adminUser.csv');

export const getBooks = (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not Implemented' });
};

export const addBook = (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not Implemented' });
};

export const deleteBook = (req: Request, res: Response) => {
  res.status(501).json({ message: 'Not Implemented' });
};
