const express = require("express");
const router = require("./Router/url");
const static = require("./Router/staticroute")
const c = require("./middleware/a.js")
const { connection } = require("./connection");
const path = require("path")
const app = express();
const URL = require("./model/users")
const User = require("./Router/user");
const cookieParser = require("cookie-parser");
app.set("view engine","ejs");
app.set("views", path.resolve("./view"));
app.use(express.json());
app.use(express.urlencoded({extended : false})) 
app.use(cookieParser());
app.use("/url",c, router);
app.use("/user",User);
app.use("/", c, static);

connection("mongodb://127.0.0.1:27017/short-url1");
const port = 801;
app.listen(port, () => {
  console.log(`SERVER STARTED on port ${port}`);
});
