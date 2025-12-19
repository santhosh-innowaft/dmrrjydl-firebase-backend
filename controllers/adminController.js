import { Admin } from "../models/Admin.js";
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/jwt.js";

export const adminLogin = async (req, res, next) => {
  const { userName, password } = req.body;
  console.log(userName,password)

  if (!userName || !password) {
    throw new AppError("Username and password required", 400);
  }

  const user = await Admin.findOne({ userName });
  console.log(user)

  if (!user) {
    throw new AppError("Invalid username or password", 401);
  }

  // If using hashed passwords:
  const isMatch = user.password === password;

  if (!isMatch) {
    throw new AppError("Invalid username or password", 401);
  }

  // Generate JWT token with userId and userName
  const token = generateToken(user._id || user.id, user.userName);

  // Success
  res.status(200).json({
    success: true,
    message: "Admin login success",
    token: token,
    user: {
      id: user._id || user.id,
      userName: user.userName
    }
  });
};