import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../types';
import { formatResponse } from '../utils/responseWrapper';

const USERS: User[] = [
    { 
        username: 'admin', 
        email: 'admin@scalex.club',
        password: 'Admin@123***',
        role: 'admin' 
    },
    { 
        username: 'Nadeem', 
        email: 'nadeem@gmail.com',
        password: 'Nadeem@123',
        role: 'user' 
    }
];

export const login = (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return formatResponse(res, 400, 'Email and password are required');
    }

    const user = USERS.find(u => u.email === email);

    if (!user) {
        return formatResponse(res, 404, 'User not found');
    }

    if (user.password !== password) {
        return formatResponse(res, 401, 'Invalid email or password');
    }

    const payload = {
        username: user.username,
        role: user.role
    };

    const secret = (process.env.JWT_SECRET as string) || 'supersecretkey';
    const token = jwt.sign(payload, secret, { expiresIn: '1h' });

    return formatResponse(res, 200, 'Login successful', {
        token,
        role: user.role
    });
};
