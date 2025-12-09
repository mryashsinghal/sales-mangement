import mongoose from "mongoose";

const SalesSchema = new mongoose.Schema({
  customer_name: String,
  phone_number: String,
  gender: String,
  age: Number,
  customer_region: String,
  customer_type: String,
  product_category: String,
  tags: [String],
  quantity: Number,
  total_amount: Number,
  final_amount: Number,
  date: Date,
  payment_method: String
});

export default mongoose.model("Sales", SalesSchema);