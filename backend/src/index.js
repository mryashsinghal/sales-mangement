import express from 'express';
import cors from 'cors';
import salesRoutes from './routes/sales.routes.js';
import { PORT } from './config.js';

import connectDB from './db.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/sales", salesRoutes);


  try {
    await connectDB();
    console.log("MongoDB Connected");

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("MongoDB Connection Failed:", err.message);
    process.exit(1);
  }



