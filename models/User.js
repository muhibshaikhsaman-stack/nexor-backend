const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    role: {
      type: String,
      enum: ['Free Member', 'Pro Member', 'Admin'],
      default: 'Free Member'
    },
    bio: {
      type: String,
      default: 'NEXORA Workspace Member',
      maxlength: 300
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
