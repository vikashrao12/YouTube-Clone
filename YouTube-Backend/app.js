const express = require("express");
const app = express();
const mongoose = require("mongoose");
const DB_PATH = "mongodb+srv://vikashraw12:vikashraw12@vikashraw.10spsq4.mongodb.net/youtube?retryWrites=true&w=majority&appName=Vikashraw";
const authRoutes = require("./Routes/authRouter")
const videoRouter = require("./Routes/videoRouter");
const commentsRouter = require("./Routes/commentsRouter");
const fs = require("fs");
const cors = require("cors");




app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/video",videoRouter);
app.use("/api/comments",commentsRouter)
app.use("/uploads", express.static("uploads"));
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

mongoose.connect(DB_PATH).then(() => {

  console.log("connected to database");
  app.listen(3001, () => {
    console.log(`Server is running on port  http://localhost:${3001}`);
  });
});