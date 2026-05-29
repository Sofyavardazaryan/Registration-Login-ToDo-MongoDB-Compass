const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const path = require("path");

const authRouter = require("./routes/auth");
const todoRouter = require("./routes/todo");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/todo-app")
  .then(() => console.log("MongoDB connected"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: false }));

app.use(session({
  secret: "secret123",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: "mongodb://127.0.0.1:27017/todo-app"
  })
}));

app.use("/auth", authRouter);
app.use("/todos", todoRouter);

app.get("/", (req, res) => {
  res.redirect("/auth/login");
});

module.exports = app;