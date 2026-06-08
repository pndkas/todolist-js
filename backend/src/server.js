import "dotenv/config";
import app from "./app.js";

// ถ้า import dotenv from 'dotenv'
// ต้อง dotenv.config เพื่อลื้อเครื่องมือมันออกมาใช้

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
