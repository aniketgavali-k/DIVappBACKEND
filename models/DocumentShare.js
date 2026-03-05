const mongoose = require("mongoose");

const shareSchema = new mongoose.Schema({
  documentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Document",
    required: true
  },

  sharedWith: {
    type: String
  },

  accessToken: {
    type: String,
    required: true
  },

  expiresAt: {
    type: Date,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("DocumentShare", shareSchema);