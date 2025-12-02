import mongoose, { Schema,model } from 'mongoose';
const userSchema = new Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  username: {
    type: String,
    required: true,
    trim: true,
    index: true,
    lowercase: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true
  },
  avatar: {
    type: String,
    required: true
  },
  coverImage: {
    type: String,
    required: true
  },
  watchHistory: [
    {
      type: Schema.Types.ObjectId,
      ref: "Video"
    }
  ],
  password: {
    type: String,
    required: [true, 'Password is Required']
  },
  refreshToken: {
    type: String
  }
}, { timestamps: true });
const User = model('User', userSchema);
//export { User }