import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./config/database.js";

const PORT = Number(process.env.PORT || 5000);

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("PORT must be a valid TCP port number.");
}

try {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Black Oak Society API running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Backend startup failed:", error.message);
  process.exitCode = 1;
}
