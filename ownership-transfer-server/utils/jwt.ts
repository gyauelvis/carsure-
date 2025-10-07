import jwt from 'jsonwebtoken';
import { TransferTokenPayload } from './types';

export function verifyTransferToken(token: string): TransferTokenPayload | null {
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!,
            {
                issuer: 'carsure',
                audience: 'ownership-transfer'
            }
        ) as TransferTokenPayload;
        if (decoded.type !== 'ownership_transfer') {
            throw new Error('Invalid token type');
        }

        return decoded;
    } catch (error) {
        console.error('Token verification failed:', error);
        return null;
    }
}

export function isTokenExpired(token: string): boolean {
    try {
        const decoded = jwt.decode(token) as any;
        if (!decoded?.exp) return true;

        return Date.now() >= decoded.exp * 1000;
    } catch {
        return true;
    }
}