import jwt from 'jsonwebtoken';
import { User } from '../types';

const Users: User[] = [
  {
    username: 'admin',
    email: 'admin@scalex.club',
    password: 'Admin@123***',
    role: 'admin'
  },
  {
    username: 'john_doe',
    email: 'john@doe.com',
    password: 'John_doe@123',
    role: 'user'
  }
];

interface LoginResponse {
  token: string;
  role: string;
}

export const authenticateUser = (email: string, password: string): LoginResponse | null => {
  const user = Users.find(u => u.email === email);

  if (!user) {
    return null;
  }

  if (user.password !== password) {
    throw new Error('Invalid password');
  }

  const payload = {
    username: user.username,
    role: user.role
  };

  const secret = (process.env.JWT_SECRET as string) || 'supersecretkey';
  const token = jwt.sign(payload, secret, { expiresIn: '1d' });

  return {
    token,
    role: user.role
  };
};
