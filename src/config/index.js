import dotenv from "dotenv";
dotenv.config();

export default { 
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI || "mongodb+srv://coder:coderpass@cluster0.xci8eah.mongodb.net/myPets?retryWrites=true&w=majority&appName=Cluster0",
  SECRET: process.env.SECRET
};