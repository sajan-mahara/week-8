import jwt from "jsonwebtoken";
export function protect(req, res, next) {
  const token = req.cookies?.taskflow_token;
  if (!token) return res.status(401).json({ message: "Please sign in to continue." });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch {
    return res.status(401).json({ message: "Your session is invalid or has expired." });
  }
}
