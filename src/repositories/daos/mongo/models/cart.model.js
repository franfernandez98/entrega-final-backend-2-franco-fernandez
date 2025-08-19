import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({

    name: {
    type: String,
    required: true
  },
  
  number: {
    type: Number,
    unique: true
  },
   orders: [
      {
        type:  mongoose.Schema.Types.ObjectId,
        ref: "orders",
      },
    ],

  products: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      quantity: Number
    }
  ]
});


const cartModel = mongoose.model("Cart", cartSchema);

export default cartModel