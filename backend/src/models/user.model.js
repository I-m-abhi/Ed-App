import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please Enter Your Name'],
    minLength: [3, 'Name must be atleast 3 characters']
  },
  email: {
    type: String,
    required: true,
    required: [true, "Please Enter Your Email"],
    unique: true,
  },
  // mobile: {
  //   type: Number,
  //   minLength: [10, 'Mobile must be 10 characters'],
  //   maxLength: [10, 'Mobile must be 10 characters'],
  //   required: [true, "Please Enter Your Number"],
  //   unique: true,
  // },
  password: {
    type: String,
    required: [true, "Please Enter Your Password"],
    minLength: [8, "Password must be atleast 8 characters"],
    select: false,
  },
  // avatar: {
  //   public_id: {
  //     type: String,
  //     required: true,
  //   },
  //   url: {
  //     type: String,
  //     required: true,
  //   }
  // },
  role: {
    type: String,
    default: "user",
  },
},{ timestamps: true })

// Hashing password before saving to the database
userSchema.pre('save', async function(next) {
  if(!this.isModified('password')) {
    return next()
  }
  this.password = await bcryptjs.hash(this.password, 10);
  next()
})

// Method to generate JWT token
userSchema.methods.generateToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
}

// Method to compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
}

const User = mongoose.model('User', userSchema);

export default User;