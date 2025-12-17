import { Router } from 'express';
import { getBooks, addBook, deleteBook } from '../controllers/book.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

import { validate } from '../middleware/validate.middleware';
import { addBookSchema, deleteBookSchema } from '../schemas/validation.schemas';

const router = Router();

router.get('/home', authenticateJWT, getBooks);
router.post('/addBook', authenticateJWT, authorizeRole(['admin']), validate(addBookSchema), addBook);
router.delete('/deleteBook', authenticateJWT, authorizeRole(['admin']), validate(deleteBookSchema), deleteBook);

export default router;
