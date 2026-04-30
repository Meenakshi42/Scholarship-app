const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  age: Number,
  phoneNumber: {
    type: String,
    required: true
  },
  courseEnrolled: {
    courseName: {
      type: String,
      enum: ["WEB"]
    }
  }
});

module.exports = mongoose.model("User", userSchema);