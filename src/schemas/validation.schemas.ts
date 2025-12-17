import { z } from 'zod';

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
  }),
});

export const addBookSchema = z.object({
  body: z.object({
    bookName: z.string().min(1, 'Book name is required'),
    author: z.string().min(1, 'Author is required'),
    publicationYear: z.number().int().min(1, 'Valid publication year is required'),
  }),
});

export const deleteBookSchema = z.object({
  body: z.object({
    bookName: z.string().min(1, 'Book name is required'),
  }),
});
