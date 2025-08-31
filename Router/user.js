const {setUser,getUser} = require("../service/auth.js")
const shortid = require("shortid");
const User = require("../model/data.js");
const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
router.post("/", (req, res) => {
   console.log("Form Data Received:", req.body); 

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.json({ message: " No data received from form" });
  }
  const { name, email, password } = req.body;

  User.create({ name, email, password })
  res.render("login");
});
router.post("/login",async(req,res)=>
{
  const {email,password} = req.body
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.json({ message: " No data received from form" });
  }
  const user = await User.findOne( { email , password});
  if(!user) res.render("login");
  const sessionID = uuidv4();
  setUser(sessionID,user)
res.cookie("uid", sessionID);
  return res.redirect("/")
})

module.exports = router;
