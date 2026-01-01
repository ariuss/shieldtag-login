import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../utils/db.js";
import { generateAccessToken, generateRefreshToken } from "../utils/tokens.js";
import { registrationSchema, loginSchema } from "../utils/schema.js";
import { validateData } from "../middleware/validationMiddleware.js";
import dayjs from "dayjs";

const router = express.Router();

router.post("/register", validateData(registrationSchema), async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = db
      .prepare("SELECT * FROM users WHERE email = ?")
      .get(email);
    if (existing)
      return res.status(400).json({ message: "Email already in use" });

    const hashedPassword = await bcrypt.hash(password, 12);
    db
      .prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)")
      .run(name, email, hashedPassword);

    res.status(201).json({ message: "User registered" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", validateData(loginSchema), async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const expiresAt = dayjs().add(7, "days").unix();
    db.prepare(
      "INSERT INTO refresh_tokens (token, user_id, expires_at) VALUES (?, ?, ?)",
    ).run(refreshToken, user.id, expiresAt);

    const cookieOptions = {
      httpOnly: true,
      // secure: true,                 // Set to true in production (HTTPS only)
      sameSite: "strict",              // Or 'lax' for cross-origin scenarios
      path: "/api/auth/refresh",       // Restrict access to only refresh route
      maxAge: 7 * 24 * 60 * 60 * 100,  // 7 days
    };
    res
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json({ accessToken, id: user.id });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/refresh", (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken) return res.status(401).json({ message: "No refresh token" });

  const record = db
    .prepare("SELECT * FROM refresh_tokens WHERE token = ?")
    .get(refreshToken);
  if (!record) return res.status(403).json({ message: "Invalid refresh token" });

  if (record.expires_at < Math.floor(Date.now() / 1000)) {
    return res.status(403).json({ message: "Refresh token expired" });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
    const accessToken = generateAccessToken({
      id: decoded.id,
      email: decoded.email,
    });
    res.json({ accessToken });
  } catch {
    res.status(403).json({ message: "Invalid refresh token" });
  }
});

router.post("/logout", (req, res) => {
  const { refreshToken } = req.cookies;
  if (refreshToken) {
    db.prepare("DELETE FROM refresh_tokens WHERE token = ?").run(refreshToken);
  }
  res.json({ message: "Logged out" });
});

export default router;
