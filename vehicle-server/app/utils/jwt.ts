import jwt from 'jsonwebtoken';
interface TokenInterface {
    id: string;
    vin: string;
    ownerID: string;
    type: 'theft_report';
}


export function verifyTransferToken(token: string): TokenInterface | null {
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!,
            {
                issuer: 'carsure',
                audience: 'theft-report'
            }
        ) as TokenInterface;
        if (decoded.type !== 'theft_report') {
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