import mongoose from "mongoose";

const businessSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  products: {
    type: Array,
    default: []
  }
});

const businessModel = mongoose.model("Business", businessSchema);

export default businessModel