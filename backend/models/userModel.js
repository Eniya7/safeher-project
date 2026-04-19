const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,

  contacts: [
    {
      name: String,
      phone: String,
      relation: String
    }
  ]
});

module.exports = mongoose.model("User", userSchema);