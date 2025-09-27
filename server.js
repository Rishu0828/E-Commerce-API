import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRouter from "./Routes/userRouter.js";
import productRouter from "./Routes/productRouter.js";
import cartRouter from "./Routes/cartRouter.js";

import { config } from "dotenv";
const app = express();

app.use(bodyParser.json());

// dotenv setup
config({ path: ".env" });

//home route
app.get("/", (req, res) => {
  res.json({ message: "This is Home Route" });
});


// User Router
app.use("/api/user", userRouter);

// Product Router
app.use("/api/product", productRouter);

// Cart Router
app.use("/api/cart", cartRouter);

//database connection
mongoose
  .connect(process.env.DATABASE_URL, {
    dbName: process.env.DATABASE_NAME,
  })
  .then(() => console.log("DB CONNECTION SUCCESSFULLY....!"))
  .catch((err) => console.log(err));

const port = process.env.PORT || 1000;
app.listen(port, () => console.log(`Server is running on port ${port}`));
