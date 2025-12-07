const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models');
const { User } = db;
const { Op } = require('sequelize');
const { validationResult } = require('express-validator');

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'your_jwt_secret',
    { expiresIn: '24h' }
  );
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password, role, studentId, phone } = req.body;

  try {
    // Check if user already exists
    let user = await User.findOne({
      where: {
        [Op.or]: [
          { email },
          ...(studentId ? [{ studentId }] : [])
        ]
      }
    });

    if (user) {
      return res.status(400).json({ 
        errors: [{ msg: 'User already exists with this email or student ID' }] 
      });
    }

    // Create user
    user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: role || 'student',
      studentId: studentId || null,
      phone: phone || null,
      isActive: true
    });

    // Generate token
    const token = generateToken(user);

    // Remove password from response
    const userResponse = user.get();
    delete userResponse.password;

    res.status(201).json({
      token,
      user: userResponse
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({ 
        errors: [{ msg: 'Invalid credentials' }] 
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(400).json({
        errors: [{ msg: 'Account is deactivated. Please contact support.' }]
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        errors: [{ msg: 'Invalid credentials' }]
      });
    }

    // Generate token
    const token = generateToken(user);

    // Remove password from response
    const userResponse = user.get();
    delete userResponse.password;

    res.json({
      token,
      user: userResponse
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
