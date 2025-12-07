// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   username: { type: String, required: true, unique: true, minlength: 6 },
//   password: { type: String, required: true },

//   // Profile info
//   name: { type: String },
//   role: { type: String, enum: ["worker", "customer", "both"], default: "worker" },
//   bio: { type: String },
//   phone: { type: String },
//   email: { type: String },
//   address: { type: String },
//   profileImage: { type: String }, // URL from Cloudinary
//   instagram: { type: String },
//   facebook: { type: String },
//   rating: { type: Number, default: 0 },

//   // Services/skills
//   services: { type: [String] },

//   // Experience Images
//   experience: { type: [String] },

//   // Reviews
//   reviews: [
//     {
//       customerName: String,
//       rating: Number,
//       comment: String,
//       date: { type: Date, default: Date.now },
//     },
//   ],
// }, { timestamps: true });

// export default mongoose.model("User", userSchema);
// backend/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  // auth
  username: { type: String, required: true, unique: true, minlength: 6 },
  password: { type: String, required: true },

  // profile
  name: { type: String, default: "" },
  role: { type: String, enum: ["worker", "customer", "both"], default: "worker" },
  bio: { type: String, default: "" },
  phone: { type: String, default: "" },
  email: { type: String, default: "" },
  address: { type: String, default: "" },
  instagram: { type: String, default: "" },
  facebook: { type: String, default: "" },
  services: { type: [String], default: [] },     // list of skills
  profileImage: { type: String, default: "" },   // Cloudinary URL
  experience: { type: [String], default: [] },   // Cloudinary URLs
  rating: { type: Number, default: 0 },

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
