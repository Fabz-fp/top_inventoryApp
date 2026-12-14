function isAuthenticated(req, res, next) {
  res.set("Cache-Control", "no-store");

  if (req.session && req.session.adminId) {
    return next();
  }

  res.redirect("/login");
}

module.exports = isAuthenticated;
