import { User } from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//User Register
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  // Check if user already exists
  let user = await User.findOne({ email });
  if (user) {
    return res
      .status(400)
      .json({ message: "User already exists", success: false });
  }

  // Paswword Hashing
  const hashPassword = await bcrypt.hash(password, 10);

  // Create a new User In DB
  user = await User.create({
    name,
    email,
    password: hashPassword,
  });

  res
    .status(201)
    .json({
      message: "User Registered Successfully......!",
      user,
      success: true,
    });
};

// User Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  const user = await User.findOne({ email });
  if (!user) {
    return res
      .status(400)
      .json({ message: "User does not exist", success: false });
  }

  // Check if password is correct
  const isPasswordCorrect = await bcrypt.compare(password, user.password);
  if (!isPasswordCorrect) {
    return res
      .status(400)
      .json({ message: "Invalid Password..Plz Try Again..!", success: false });
  }

  // JWT Token
  const token = jwt.sign({ user_Id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res
    .status(200)
    .json({
      message: `${user.name} Logged In Successfully......!`,
      user,
      token,
      success: true,
    });
};
