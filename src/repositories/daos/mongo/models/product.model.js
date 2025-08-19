import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  products: {
    type: Array,
    default: []
  },
  number: {
    type: Number,
    unique: true
  },
   orders: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "orders",
      },
    ],
});

const productModel = mongoose.model("Product", productSchema);

export default productModel