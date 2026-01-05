const express = require('express');

const authRouter = express.Router();
const User = require("../models/user");


const { validateSignUpData } = require("../utils/validation")
const bcrypt = require("bcrypt");

authRouter.post("/signup", async (req, res) => {
  try {
    // adding validation
    validateSignUpData(req);

    const { firstName, lastName, emailId, password } = req.body;

    //encrypting password
    const passwordHash = await bcrypt.hash(password, 10)
    // create a new intencs of user and save to database
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });


   const savedUser =  await user.save();
   const token = await savedUser.getJWT();


      res.cookie("token", token,{
        expires: new Date(Date.now() + 8*60*60*1000), // 8 hours
      })
      

    res.json({  message: "User signed up successfully", user: savedUser });
  } catch (err) {
    res.status(500).send("Error signing up user" + err.message);
  }
});


authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("user not found");
    }

    const isPasswordValid = await user.validatePassword(password);
    if (isPasswordValid) {


      const token = await user.getJWT();


      res.cookie("token", token)
      res.send(user);
    } else {
      throw new Error("invalid password");
    }
  } catch (err) {
    res.status(500).send("error logging in user" + err.message);
  }

})


authRouter.post("/logout", async(req,res) => {
  try{
    res.cookie("token", null, {
      expires: new Date(Date.now()),
    })
    res.send("User logged out successfully");
  } catch(err){
    res.status(500).send("error logging out user" + err.message);
  }
})
module.exports = authRouter;
