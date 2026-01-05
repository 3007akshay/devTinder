const express = require('express');

const profileRouter = express.Router();
const { userAuth } = require("../middlewares/auth.js");
const { validateEditProfileData } = require('../utils/validation.js');




profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {


    const user = req.user;



    res.send(user);
  } catch (err) {
    res.status(500).send("error fetching profile" + err.message);
  }


})

profileRouter.put("/profile/edit", userAuth, async (req, res) => {
  try{
    if(!validateEditProfileData(req)){
      throw new Error("Invalid data");
    }
    const loggedIn = req.user;
    console.log(loggedIn);

    Object.keys(req.body).forEach((key) => ( loggedIn[key] = req.body[key] ))
    await loggedIn.save();

    res.send(loggedIn);
    

  } catch(err){ 
    res.status(500).send("error editing profile" + err.message);
  }
})


module.exports = profileRouter;