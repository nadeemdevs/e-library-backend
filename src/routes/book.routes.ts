import { Router } from 'express';
import { getBooks, addBook, deleteBook } from '../controllers/book.controller';
import { authenticateJWT, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

router.get('/home', authenticateJWT, getBooks);
router.post('/addBook', authenticateJWT, authorizeRole(['admin']), addBook);
router.delete('/deleteBook', authenticateJWT, authorizeRole(['admin']), deleteBook);

export default router;
