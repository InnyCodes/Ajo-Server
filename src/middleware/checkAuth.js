import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { envConfig } from '../config.js/envConfig.js';

const checkAuth =  (req, res, next) => {
    try {
        const header = req.headers.authorization;
        if (!header || !header.startsWith('Bearer ')) {
            return res.status(401).json({ status: false, message: 'Unauthorized' });
        }
        const token = header.split('Bearer ')[1];

            const payload = jwt.verify(token, envConfig.jwt.secret);
            req.user = payload;
            next();
    } catch (error) {
        return res.status(401).json({ status: false, message: 'Invalid token' });
    }
}