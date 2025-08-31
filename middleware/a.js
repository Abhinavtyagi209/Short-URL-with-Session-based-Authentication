const { setUser, getUser } = require("../service/auth.js");

async function check(req, res, next) {
      if (req.path === "/login" || req.path === "/signup") {
    return next();
  }
  const uid = req.cookies?.uid;

  if (!uid) return res.redirect("/login");

  const user = await getUser(uid);
  if (!user) return res.redirect("/signup");

  req.user = user;
  next();
}

module.exports = check;
