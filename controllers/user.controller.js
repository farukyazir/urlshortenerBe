import User from "../models/user.Schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendResetEmail, sendWelcomeEmail } from "../services/email.services.js";

export const register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    const alreadyregistered = await User.findOne({ email });
    if (alreadyregistered) {
      return res.status(404).json({
        message: "user already registered",
      });
    }
    const hashPassWord = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashPassWord,
    });
    await sendWelcomeEmail(user.email, user.firstName);
    await res.status(201).json({
      message: "Register Successfully",
    });
  } catch (error) {
    console.log("register error", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "invalid email or password",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.status(200).json({
      message: "login successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server error",
    });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });
   await sendResetEmail(email, token);
    return res.status(200).json({
      message: "Link sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};


export const changePassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { newpassword } = req.body;
    if (!newpassword) {
      return res.status(400).json({
        message: "New password is required"
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
    const hashedPassword = await bcrypt.hash(newpassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({
      message: "Password changed successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

