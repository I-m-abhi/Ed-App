import User from '../models/user.model.js';
import authToken from '../utils/authToken.js';
import HandleError from '../utils/handleError.js';
import handleAsyncError from '../middlewares/handleAsyncError.js';

export const registerUser = handleAsyncError(async (req, res) => {
  const { name, email, password } = req.body

  const user = await User.create({ name, email, password })

  authToken(user, res, 201);
});

export const loginUser = handleAsyncError(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new HandleError("Please enter email and password", 400));
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new HandleError("Invalid email or password", 401));
  }

  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    return next(new HandleError("Invalid email or password", 401));
  }

  authToken(user, res, 200);
});