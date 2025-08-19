import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  number: {
    type: Number,
    unique: true
  },
  products: [],
  totalPrice: Number,
  status: String,
  business: {
    type:  mongoose.Schema.Types.ObjectId,
    ref: "business"
  },
  user: {
    type:  mongoose.Schema.Types.ObjectId,
    ref: "users"
  }
})

const orderModel = mongoose.model("Order", orderSchema);

export default orderModel