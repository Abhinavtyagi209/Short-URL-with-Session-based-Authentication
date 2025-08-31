const express = require("express");
const router = express.Router();
const URL = require("../model/users");

router.get("/", async (req, res) => {
  console.log("Logged in user:", req.user);
  const user = req.user._id
  const allUrls = await URL.find({createdBy : user})
  console.log("User URLs:", allUrls);

  res.render("home", { user: allUrls });
});


router.get("/signup", (req, res) => {
  res.render("signup");
});

router.get("/login", (req, res) => {
  res.render("login");
});

module.exports = router;
