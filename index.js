import express from "express";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import cron from "node-cron";
import deleteExpiredTokens from "./utils/deleteExpiredTokens.js";
import authRoutes from "./routes/auth.js";
import authMiddleware from "./middleware/authMiddleware.js";
import { validateData } from "./middleware/validationMiddleware.js";
import { profileUpdateSchema } from "./utils/schema.js";
import db from "./utils/db.js";

const app = express();

const limiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 50,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "You have exceeded the request limit."
  }
})

app.use(express.json());
app.use(cookieParser());

// Non-protected routes
app.use("/api/auth", limiter, authRoutes);

// Protected routes
app.get("/api/profile/:id", authMiddleware, (req, res) => {
  // Ensure the authenticated user is requesting their own profile
  if (req.user.id !== Number(req.params.id)) {
    return res.status(403).json({ error: "Forbidden" });
  }

  const user = db
    .prepare("SELECT id, name, email FROM users WHERE id = ?;")
    .get(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

app.put(
  "/api/profile/:id",
  validateData(profileUpdateSchema),
  authMiddleware,
  (req, res) => {
    // Ensure the authenticated user is requesting their own profile
    if (req.user.id !== Number(req.params.id)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ?;").run(
      req.body.name,
      req.body.email,
      req.params.id,
    );

    const user = db
      .prepare("SELECT name, email FROM users WHERE id = ?;")
      .get(req.params.id);

    res.json(user);
  },
);

app.listen(process.env.API_PORT, () => {
  console.log(`Server running on port ${process.env.API_PORT}`);
});

// Refresh token cleanup once a day at midnight
cron.schedule("0 0 * * *", () => {
  console.log("> Running scheduled refresh token cleanup...");
  deleteExpiredTokens();
});
