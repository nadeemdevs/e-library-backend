export interface User {
    username: string;
    email?: string;
    password?: string;
    role: 'admin' | 'user';
}

export interface Book {
    bookName: string;
    author: string;
    publicationYear: number;
}
