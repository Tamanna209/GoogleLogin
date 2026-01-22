import dotenv from "dotenv";
dotenv.config();

import express from "express";
import userRouter from "./routes/user.route.js";
import passport from "passport";
import "./config/passport.config.js";
import session from "express-session";
import { dbConfig } from "./config/db.config.js";
import cors from 'cors';

const app = express();
const PORT = process.env.PORT;
console.log("ye h port", PORT);

app.use(express.json());
app.use(
  session({
    secret: "tamdev",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

// app.use(session)

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth", userRouter);

app.listen(PORT, async () => {
  await dbConfig();
  console.log(`Server started at http://localhost:${PORT}`);
});
