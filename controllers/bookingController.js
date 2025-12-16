const Room = require('../models/Room');
const Booking = require('../models/Booking');
const sendEmail = require('../utils/mailer');

const bookingController = {
  showBookingForm: async (req, res) => {
    const roomId = req.params.roomId;
    try {
      const room = await Room.getById(roomId);
      if (!room) {
        if (req.session) req.session.error_msg = 'Room not found';
        return res.redirect('/hotels');
      }
      res.render('bookings/form', { room, errors: [] });
    } catch (error) {
      console.error(error);
      if (req.session) req.session.error_msg = 'Server error while loading booking form';
      res.redirect('/hotels');
    }
  },

  createBooking: async (req, res) => {
    const roomId = req.params.roomId;
    const { check_in_date, check_out_date, guests } = req.body;
    const user = req.session.user;

    try {
      const room = await Room.getById(roomId);

      //                                                            CHECK FOR DATE CONFLICTS
      const isAvailable = await Booking.isRoomAvailable(roomId, check_in_date, check_out_date);
      if (!isAvailable) {
        return res.render('bookings/form', {
          room,
          errors: [{ msg: 'Sorry, this room is already booked for the selected dates.' }]
        });
      }

      //                                                                PERFORM EXISTING VALIDATIONS                  
      const checkIn = new Date(check_in_date);
      const checkOut = new Date(check_out_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (checkIn < today) {
        return res.render('bookings/form', { room, errors: [{ msg: 'Check-in date cannot be in the past' }] });
      }
      if (checkOut <= checkIn) {
        return res.render('bookings/form', { room, errors: [{ msg: 'Check-out date must be after check-in date' }] });
      }
      if (parseInt(guests) > room.capacity) {
        return res.render('bookings/form', { room, errors: [{ msg: `Number of guests cannot exceed room capacity of ${room.capacity}` }] });
      }

      //                                                      IF ALL CHECKS PASS, CREATE THE BOOKING 
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      const totalPrice = room.price_per_night * nights;
      const bookingData = { check_in_date, check_out_date, guests: parseInt(guests), total_price: totalPrice, user_id: user.id, room_id: roomId };
      
      const result = await Booking.create(bookingData);
      const newBookingId = result.insertId;

      //                                                    SEND CONFIRMATION EMAIL         
      const subject = `Your Booking is Confirmed! (ID: #${newBookingId})`;
      const html = `<h1>Booking Confirmed!</h1><p>Hi ${user.first_name}, thank you for your booking.</p><h3>Details:</h3><ul><li><strong>Hotel:</strong> ${room.hotel_name}</li><li><strong>Room:</strong> ${room.name}</li><li><strong>Check-in:</strong> ${check_in_date}</li><li><strong>Check-out:</strong> ${check_out_date}</li><li><strong>Guests:</strong> ${guests}</li><li><strong>Total Price:</strong> ₹${totalPrice}</li></ul>`;
      sendEmail(user.email, subject, html);

      res.render('bookings/confirmation', {
        booking: { ...bookingData, id: newBookingId, room_name: room.name, hotel_name: room.hotel_name, nights: nights }
      });

    } catch (error) {
      console.error(error);
      if (req.session) req.session.error_msg = 'Error creating booking. Please try again.';
      res.redirect(`/bookings/book/${roomId}`);
    }
  },

  getUserBookings: async (req, res) => {
    const userId = req.session.user.id;
    try {
      const bookings = await Booking.getByUserId(userId);
      res.render('bookings/history', { bookings });
    } catch (error) {
      console.error(error);
      if (req.session) req.session.error_msg = 'Error loading your bookings';
      res.redirect('/hotels');
    }
  }
};

module.exports = bookingController;