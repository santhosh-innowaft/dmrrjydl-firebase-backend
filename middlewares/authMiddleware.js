import { AppError } from '../utils/AppError.js';
import { verifyToken } from '../utils/jwt.js';

export const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('No token provided. Please provide a valid token.', 401);
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = verifyToken(token);

    // Attach user info to request
    req.user = {
      id: decoded.id,
      userName: decoded.userName
    };

    next();
  } catch (error) {
    if (error.message === 'Invalid or expired token') {
      return next(new AppError('Invalid or expired token', 401));
    }
    next(error);
  }
};

