const shortid = require("shortid");
const URL = require("../model/users")
const express = require("express");
const router = express.Router();
router.post("/", async (req, res) => {
  const body = req.body;
  
  if (!body.redirectURL) {
    return res.status(400).json({ error: "Enter a proper URL" });
  }

  const short = shortid.generate();
const newURL = await URL.create({
    shortID: short,         
    redirectURL: body.redirectURL,
    visithistory: [],
    createdBy : req.user._id,
});
 console.log(newURL,req.user_id)
 return res.json({
  status : short,
  createdBy : req.user._id
 })
});
router.get("/:id",async(req,res)=>
{
   const id = req.params.id;
   const value  = await URL.findOneAndUpdate(
    {
     shortID: id
    },
    {
      $push:{
        visithistory :
        {
          timestamp : Date.now()
        }
      }
    }
   )
   console.log("hello")
   console(value.redirectURL)
   if(!value.redirectURL) res.redirect(google.com)
    res.redirect(value.redirectURL)
})

module.exports = 
  router;
