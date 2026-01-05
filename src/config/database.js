//mongodb+srv://devTinder:dFV0V1xzIVekDMrA@cluster0.x4lnhas.mongodb.net/

const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect("mongodb+srv://devTinder:dFV0V1xzIVekDMrA@cluster0.x4lnhas.mongodb.net/devTinder")
}



module.exports = connectDB;