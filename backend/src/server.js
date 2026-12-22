import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
const PORT = process.env.PORT || 5000;
async function start() {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) throw new Error("MONGODB_URI and JWT_SECRET must be configured.");
  await connectDB();
  app.listen(PORT, () => console.log(`TaskFlow API listening on port ${PORT}`));
}
start().catch(err => { console.error("Server startup failed:", err); process.exit(1); });
