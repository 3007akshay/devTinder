const validator = require("validator");

const validateSignUpData = (req) => {
  //validating req body
  const { firstName, lastName, emailId, password } = req.body;
  if (!firstName || !lastName) {
    throw new Error("name is not valid");
  } else if (!validator.isEmail(emailId)) {
    throw new Error("email is not valid");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("not a valid password");
  }
};


const validateEditProfileData = (req) => {
  const allowedEditFields = ["firstName", "lastName","emailId", "age", "gender"];

    const isEditAllowed = Object.keys(req.body).every((field) => allowedEditFields.includes(field))

    return isEditAllowed;
}


module.exports = {
  validateSignUpData, 
  validateEditProfileData
};
