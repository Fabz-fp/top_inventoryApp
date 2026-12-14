const crypto = require("node:crypto");

function csrfProtection(req, res, next) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString("hex");
  }

  res.locals.csrfToken = req.session.csrfToken;

  const methodsThatChangeData = ["POST", "PUT", "PATCH", "DELETE"];

  if (!methodsThatChangeData.includes(req.method)) {
    return next();
  }

  const submittedToken = req.body?._csrf;
  const sessionToken = req.session.csrfToken;

  if (
    typeof submittedToken !== "string" ||
    submittedToken.length !== sessionToken.length ||
    !crypto.timingSafeEqual(
      Buffer.from(submittedToken),
      Buffer.from(sessionToken)
    )
  ) {
    return res.status(403).send("Invalid or missing CSRF token.");
  }

  next();
}

module.exports = csrfProtection;
