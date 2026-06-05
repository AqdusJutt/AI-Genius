import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';

export const protect = async (req, res, next) => {
  try {
    // 1. Read Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('No token provided', 401));
    }

    // 2. Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return next(new AppError('No token provided', 401));
    }

    // 3. Verify token
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // 4. Attach decoded payload to req.user
      req.user = decoded;
      next();
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return next(new AppError('Token expired', 401));
      }
      if (err.name === 'JsonWebTokenError') {
        return next(new AppError('Invalid token', 401));
      }
      return next(err);
    }
  } catch (err) {
    next(err);
  }
};
