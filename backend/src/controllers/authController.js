import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { generateAccessToken, generateRefreshToken } from '../utils/generateTokens.js';
import jwt from 'jsonwebtoken';

// Cookie options helper
const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
});

export const register = async (req, res, next) => {
  try {
    const { fullName, email, password, role } = req.body;

    // Validate request inputs
    if (!fullName || !email || !password) {
      return next(new AppError('Please provide all required fields', 400));
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError('Email is already registered', 400));
    }

    // Create user. Pre-save hook hashes the password.
    await User.create({
      fullName,
      email,
      password,
      role: role || 'Free_User',
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }

    // Find user and select password (to compare)
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password', 401));
    }

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save refresh token to user in database (whitelist)
    user.refreshToken = refreshToken;
    await user.save();

    // Set refresh token in cookie
    res.cookie('refreshToken', refreshToken, getCookieOptions());

    res.status(200).json({
      success: true,
      accessToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return next(new AppError('No refresh token provided', 401));
    }

    try {
      // Verify refresh token signature
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

      // Find user and ensure refresh token is whitelisted
      const user = await User.findById(decoded.id);
      if (!user || user.refreshToken !== refreshToken) {
        // Clear invalid token from browser cookies
        res.clearCookie('refreshToken', getCookieOptions());
        return next(new AppError('Invalid or expired refresh token', 401));
      }

      // Issue new access token
      const accessToken = generateAccessToken(user);

      res.status(200).json({
        success: true,
        accessToken,
      });
    } catch (err) {
      // Clear cookie if JWT verification fails
      res.clearCookie('refreshToken', getCookieOptions());
      return next(new AppError('Invalid or expired refresh token', 401));
    }
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    // Clear refresh token in database if it exists
    if (refreshToken) {
      try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        await User.findByIdAndUpdate(decoded.id, { refreshToken: null });
      } catch (err) {
        // If token verification fails, try logout using authorization user payload if available
        if (req.user && req.user.id) {
          await User.findByIdAndUpdate(req.user.id, { refreshToken: null });
        }
      }
    } else if (req.user && req.user.id) {
      await User.findByIdAndUpdate(req.user.id, { refreshToken: null });
    }

    // Clear client-side cookie
    res.clearCookie('refreshToken', getCookieOptions());

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res, next) => {
  try {
    // req.user contains { id, email, role } from protect middleware
    const user = await User.findById(req.user.id).select('-password -refreshToken');
    if (!user) {
      return next(new AppError('User no longer exists', 404));
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password -refreshToken').sort({ createdAt: -1 });
    
    const stats = {
      total: users.length,
      free: users.filter(u => u.role === 'Free_User').length,
      premium: users.filter(u => u.role === 'Premium_User').length,
      admin: users.filter(u => u.role === 'Admin').length,
    };

    res.status(200).json({
      success: true,
      stats,
      users,
    });
  } catch (error) {
    next(error);
  }
};

