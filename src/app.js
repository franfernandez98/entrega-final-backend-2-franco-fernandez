import express from "express";
import config from "./config/index.js";
import authMiddleware from "./middlewares/auth.middleware.js";
import indexRouter from "./routes/index.router.js";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

// Sessiones con passport
import session from "express-session"
import cookieParser from "cookie-parser";
import passport from "passport";
import cors from "cors";
import initializedPassport from "./config/passport/config.js";

const { PORT, MONGO_URI, SECRET } = config;
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Middlewares
app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || "mi_secreto",
  saveUninitialized: true,
  resave: false,
  cookie: {
    httpOnly: true,
    sameSite: true,
    maxAge: 24 * 60 * 60
  }
}));
app.use(cors());
app.use(authMiddleware);

initializedPassport();
app.use(passport.initialize());
app.use(passport.session());

app.use("/api", indexRouter);

app.listen(PORT, () => console.log(`listening on port ${PORT}`))

// Conectando a la base de datos
mongoose.connect(MONGO_URI, { dbName: "integrative_practice" })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error({ error: err.message })
    process.exit(1)
  });