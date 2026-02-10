
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
 // const cookies = req.cookies;
 //or we just write 
 try{

  // reading token from cookies
  const {token} = req.cookies;
  if(!token){
    return res.status(401).send("login to access this resource");
  }

 const decodedObj = jwt.verify(token, "devTinder@321");

 const { _id} = decodedObj;
 const user = await User.findById(_id);
 if(!user){
    throw new Error("user not found");
 }
 req.user = user;
 next();}
 catch(err){
    res.status(500).send("error authenticating user" + err.message);
 }

}

module.exports = {
  userAuth
}
