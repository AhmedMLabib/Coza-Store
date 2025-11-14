// ADMIN EMAIL: admin@gmail.com
// ADMIN PASSWORD: 11111111

// USER EMAIL: user@gmail.com
// USER PASSWORD: 11111111
const express = require("express");
const connectDB = require("./config/db.config");
const userRouter = require("./Routes/user.router");
const productRouter = require("./Routes/product.router");
const orderRouter = require("./Routes/orders.router");
const messageRouter = require("./Routes/message.router");
const cors = require("cors");
const port = 3000;
const app = express();
app.use(cors());
// app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());

app.use("/images", express.static("./images"));

connectDB();
app.use("/user", userRouter);
app.use("/products", productRouter);

app.use("/orders", orderRouter);

app.use("/message", messageRouter);

app.listen(port, () => {
  console.log(`server is running at port ${port}`);
});
