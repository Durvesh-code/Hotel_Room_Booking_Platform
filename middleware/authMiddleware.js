const authMiddleware = {
  requireAuth: (req, res, next) => {
    if (!req.session.user) {
      return res.redirect('/login');
    }
    next();
  },

  redirectIfAuth: (req, res, next) => {
    if (req.session.user) {
      return res.redirect('/hotels');
    }
    next();
  }
};

module.exports = authMiddleware;