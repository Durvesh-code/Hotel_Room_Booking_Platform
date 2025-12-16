const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const hotelRoutes = require('./routes/hotelRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false,
    maxAge: 24 * 60 * 60 * 1000 
  }
}));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use((req, res, next) => {
  
  res.locals.user = (req.session && req.session.user) ? req.session.user : null;
  res.locals.success_msg = (req.session && req.session.success_msg) ? req.session.success_msg : null;
  res.locals.error_msg = (req.session && req.session.error_msg) ? req.session.error_msg : null;
  

  if (req.session) {
    delete req.session.success_msg;
    delete req.session.error_msg;
  }
  
  next();
});


app.use('/', authRoutes);
app.use('/hotels', hotelRoutes);
app.use('/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.render('index');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});