const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const sendEmail = require('../utils/mailer'); // Import the mailer

const authController = {
  showRegister: (req, res) => {
    res.render('auth/register', { errors: [], formData: {} });
  },

  register: async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.render('auth/register', {
        errors: errors.array(),
        formData: req.body
      });
    }

    const { username, password, email, first_name, last_name } = req.body;

    try {
      const existingUser = await User.findByUsername(username);
      if (existingUser) {
        return res.render('auth/register', { errors: [{ msg: 'Username already exists' }], formData: req.body });
      }
      const existingEmail = await User.findByEmail(email);
      if (existingEmail) {
        return res.render('auth/register', { errors: [{ msg: 'Email already exists' }], formData: req.body });
      }

      await User.create({ username, password, email, first_name, last_name });

      // --- 📧 SEND WELCOME EMAIL ---
      const subject = 'Welcome to HotelBooking!';
      const html = `<h1>Hi ${first_name},</h1><p>Thank you for creating an account. Your perfect stay is just a click away!</p>`;
      sendEmail(email, subject, html); 
      if (req.session) {
        req.session.success_msg = 'Registration successful! Please log in.';
      }
      res.redirect('/login');
    } catch (error) {
      console.error(error);
      res.render('auth/register', { errors: [{ msg: 'Server error' }], formData: req.body });
    }
  },

  showLogin: (req, res) => {
    const success_msg = req.session ? req.session.success_msg : null;
    const error_msg = req.session ? req.session.error_msg : null;
    if (req.session) {
      delete req.session.success_msg;
      delete req.session.error_msg;
    }
    res.render('auth/login', { errors: [], formData: {}, success_msg, error_msg });
  },

  login: async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('auth/login', { errors: errors.array(), formData: req.body });
    }

    const { username, password } = req.body;

    try {
      const user = await User.findByUsername(username);
      if (!user) {
        return res.render('auth/login', { errors: [{ msg: 'Invalid credentials' }], formData: req.body });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch) {
        req.session.user = { id: user.id, username: user.username, email: user.email, first_name: user.first_name, last_name: user.last_name };

        // --- 📧 SEND LOGIN NOTIFICATION EMAIL ---
        const subject = 'Successful Login to Your Account';
        const html = `<h1>Hi ${user.first_name},</h1><p>We detected a new login to your HotelBooking account.</p><p>If this was not you, please secure your account immediately.</p>`;
        sendEmail(user.email, subject, html);  

        return res.redirect('/hotels');
      } else {
        res.render('auth/login', { errors: [{ msg: 'Invalid credentials' }], formData: req.body });
      }
    } catch (error) {
      console.error(error);
      res.render('auth/login', { errors: [{ msg: 'Server error' }], formData: req.body });
    }
  },

  logout: (req, res) => {
    if (req.session) {
      req.session.destroy((err) => {
        if (err) {
          console.error(err);
        }
        res.redirect('/');
      });
    } else {
      res.redirect('/');
    }
  }
};

module.exports = authController;