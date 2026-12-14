const bcrypt = require("bcryptjs");
const db = require("../db/queries");

function loginGet(req, res) {
  if (req.session.adminId) {
    return res.redirect("/admin");
  }

  res.render("auth/login", {
    title: "Admin Login | SoundBurrow",
    error: null,
  });
}

async function loginPost(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).render("auth/login", {
        title: "Admin Login | SoundBurrow",
        error: "Please enter your username and password.",
      });
    }

    const admin = await db.getAdminByUsername(username.trim());

    if (!admin) {
      return res.status(401).render("auth/login", {
        title: "Admin Login | SoundBurrow",
        error: "Invalid username or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      admin.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).render("auth/login", {
        title: "Admin Login | SoundBurrow",
        error: "Invalid username or password.",
      });
    }

    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      req.session.adminId = admin.id;

      req.session.save((error) => {
        if (error) {
          return next(error);
        }

        res.redirect("/admin");
      });
    });
  } catch (error) {
    next(error);
  }
}

function logoutPost(req, res, next) {
  req.session.destroy((error) => {
    if (error) {
      return next(error);
    }

    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
}

module.exports = {
  loginGet,
  loginPost,
  logoutPost,
};
