const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  documentType: {
    type: String,
    enum: [
      "aadhaar",
      "pancard",
      "voterid",
      "passport",
      "certificate",
      "marksheet"
    ],
    required: true
  },

  filePath: {
    type: String,
    required: true
  },

  fileHash: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Document", documentSchema);