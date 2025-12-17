import { Request, Response } from 'express';
import { Book } from '../types';
import { formatResponse, sendError } from '../utils/responseWrapper';
import { getAllBooks, createBook, removeBook } from '../services/book.service';

export const getBooks = (req: Request, res: Response) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json(sendError('Unauthorized', 401));
    }

    const books = getAllBooks(user.role);
    return formatResponse(res, 200, 'Books retrieved successfully', books);
  } catch (error) {
    return res.status(500).json(sendError((error as Error).message, 500));
  }
};

export const addBook = (req: Request, res: Response) => {
  try {
    const { bookName, author, publicationYear } = req.body;

    const newBook: Book = { bookName, author, publicationYear };
    const createdBook = createBook(newBook);

    return formatResponse(res, 201, 'Book added successfully', createdBook);
  } catch (error) {
    return res.status(500).json(sendError((error as Error).message, 500));
  }
};

export const deleteBook = (req: Request, res: Response) => {
  try {
    const { bookName } = req.body;

    const isDeleted = removeBook(bookName);

    if (!isDeleted) {
      return res.status(404).json(sendError('Book not found', 404));
    }

    return formatResponse(res, 200, 'Book deleted successfully');
  } catch (error) {
    return res.status(500).json(sendError((error as Error).message, 500));
  }
};
