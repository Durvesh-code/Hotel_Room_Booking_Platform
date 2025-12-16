const Hotel = require('../models/Hotel');
const Room = require('../models/Room');

const hotelController = {
  listHotels: async (req, res) => {
    try {
      let hotels;
      //                   Check if a search term exists in the request
      if (req.query.search) {
        hotels = await Hotel.search(req.query.search);
      } else {
        hotels = await Hotel.getAll();
      }
      
      // Pass hotels AND the searchTerm back to the view
      res.render('hotels/index', { 
        hotels, 
        searchTerm: req.query.search || '' 
      });
      
    } catch (error) {
      console.error(error);
      req.session.error_msg = 'Error loading hotels';
      res.redirect('/');
    }
    if (req.session) {
      req.session.error_msg = 'Error loading hotels';
    }
  },

  showHotel: async (req, res) => {
    const hotelId = req.params.id;

    try {
      const hotel = await Hotel.getById(hotelId);

      if (!hotel) {
        req.session.error_msg = 'Hotel not found';
        return res.redirect('/hotels');
      }

      const rooms = await Hotel.getRoomsByHotelId(hotelId);
      res.render('hotels/show', { hotel, rooms });

    } catch (error) {
      console.error(error);
      req.session.error_msg = 'Error loading hotel details';
      res.redirect('/hotels');
    }
    // Update all session message settings to check if session exists
    if (req.session) {
      req.session.error_msg = 'Error loading hotels';
    }
  }
};

module.exports = hotelController;