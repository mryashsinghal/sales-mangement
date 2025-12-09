

import fs from "fs";
import csv from "csv-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Sales from "../src/models/Sales.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

(async () => {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB");

  const sales = [];

  fs.createReadStream("src/data/sales.csv")
    .pipe(csv())
    .on("data", (raw) => {
      sales.push({
        customer_name: raw["Customer Name"] || raw["Name"] || "",
        phone_number: raw["Phone Number"] || raw["Phone"] || "",
        gender: raw["Gender"] || "",
        age: Number(raw["Age"] || 0),
        customer_region: raw["Customer Region"] || raw["Region"] || "",
        customer_type: raw["Customer Type"] || "",
        product_category: raw["Product Category"] || "",
        tags: raw["Tags"] ? raw["Tags"].split(",").map(t => t.trim()) : [],
        quantity: Number(raw["Quantity"] || 0),
        total_amount: Number(raw["Total Amount"] || 0),
        final_amount: Number(raw["Final Amount"] || 0),
        date: raw["Date"] ? new Date(raw["Date"]) : null,
        payment_method: raw["Payment Method"] || ""
      });
    })
    .on("end", async () => {
      await Sales.insertMany(sales);
      console.log("CSV Import Completed");
      process.exit(0);
    });
})();
