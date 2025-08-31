const mongoose = require("mongoose")
const userschema =  mongoose.Schema({
    shortID : {
        type:String,
        required:true,
        unique:true,
    },

    redirectURL : {
        type:String, 
        required:true,
    },
    visithistory : [{timestamp : {type:Number}}],
    createdBy: {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'user'
    }
    },
    {timestamps : true}
)
const URL = mongoose.model("url",userschema);
module.exports = URL;
