const mongoose = require("mongoose");

const identitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
  },

  fullName: {
    type: String,
    required: true
  },

  dob: {
    type: Date,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  governmentIdNumber: {
    type: String
  },

  profilePhoto: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Identity", identitySchema);