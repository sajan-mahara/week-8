import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000,
  path: "/"
});
const issueCookie = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("taskflow_token", token, cookieOptions());
};
const safeUser = user => ({ id: user._id, name: user.name, email: user.email });

export async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password)
      return res.status(400).json({ message: "Name, email and password are required." });
    if (password.length < 8)
      return res.status(400).json({ message: "Password must contain at least 8 characters." });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail }))
      return res.status(409).json({ message: "An account with this email already exists." });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: hash });
    issueCookie(res, user._id);
    res.status(201).json({ message: "Your TaskFlow account is ready.", user: safeUser(user) });
  } catch (err) { next(err); }
}
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required." });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: "Email or password is incorrect." });
    issueCookie(res, user._id);
    res.json({ message: "Welcome back to TaskFlow.", user: safeUser(user) });
  } catch (err) { next(err); }
}
export async function me(req, res, next) {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ message: "Account no longer exists." });
    res.json({ user: safeUser(user) });
  } catch (err) { next(err); }
}
export function logout(req, res) {
  res.clearCookie("taskflow_token", { ...cookieOptions(), maxAge: undefined });
  res.json({ message: "You have signed out." });
}
