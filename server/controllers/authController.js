const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();

const sendTokenResponse = (user, statusCode, res) => {
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });

  res.status(statusCode).json({
    success: true,
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar
    }
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
      console.warn("Registration failed: Missing fields");
      return res.status(400).json({ success: false, message: 'Please provide all fields' });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      console.warn(`Registration failed: User already exists for email ${email}`);
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      }
    });

    console.log(`✅ User registered successfully: ${email}`);
    sendTokenResponse(user, 201, res);
  } catch (err) {
    console.error("❌ Backend Error (register):", err);
    res.status(500).json({ success: false, message: err.message || 'Server Error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      console.warn("Login failed: Missing email or password");
      return res.status(400).json({ success: false, message: 'Please provide an email and password' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      console.warn(`Login failed: No user found for email ${email}`);
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.warn(`Login failed: Incorrect password for email ${email}`);
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    console.log(`✅ User logged in successfully: ${email}`);
    sendTokenResponse(user, 200, res);
  } catch (err) {
    console.error("❌ Backend Error (login):", err);
    res.status(500).json({ success: false, message: err.message || 'Server Error' });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    
    // Remove password from response
    delete user.password;
    
    res.status(200).json({
      success: true,
      user,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
