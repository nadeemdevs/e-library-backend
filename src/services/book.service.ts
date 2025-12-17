import path from 'path';
import { readCSV, appendToCSV, writeCSV } from '../utils/csvHandler';
import { Book } from '../types';

const REGULAR_USER_CSV = path.join(__dirname, '../../data/regularUser.csv');
const ADMIN_USER_CSV = path.join(__dirname, '../../data/adminUser.csv');

export const getAllBooks = (role: string): Book[] => {
    let books: Book[] = [];
    const regularBooks = readCSV<Book>(REGULAR_USER_CSV);

    if (role === 'admin') {
        const adminBooks = readCSV<Book>(ADMIN_USER_CSV);
        books = [...regularBooks, ...adminBooks];
    } else {
        books = regularBooks;
    }
    return books;
};

export const createBook = (book: Book): Book => {
    appendToCSV(REGULAR_USER_CSV, [book]);
    return book;
};

export const removeBook = (bookName: string): boolean => {
    const regularBooks = readCSV<Book>(REGULAR_USER_CSV);
    const initialLength = regularBooks.length;
    
    const filteredBooks = regularBooks.filter(
        book => book.bookName.toLowerCase() !== bookName.toLowerCase()
    );

    if (filteredBooks.length === initialLength) {
        return false;
    }

    writeCSV(REGULAR_USER_CSV, filteredBooks);
    return true;
};
