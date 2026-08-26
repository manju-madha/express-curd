// This file describes what a "user" looks like inside MongoDB.
//
// Fields we need:
//   username   - text, required, unique
//   email      - text, required, unique, lowercase
//   password   - text, required  (we store the bcrypt HASH, never the real password)
//   createdAt  - date, defaults to now
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User",userSchema)