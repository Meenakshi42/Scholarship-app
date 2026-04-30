const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const app = express();

// DB connect
mongoose.connect("mongodb://127.0.0.1:27017/scholarshipDB")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Session + Passport
app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

// Dummy login
passport.use(new LocalStrategy((username, password, done) => {
  if (username === "admin" && password === "123") {
    return done(null, { id: 1, name: "Admin" });
  }
  return done(null, false);
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => done(null, { id }));

// Routes
const userRoutes = require("./routes/userRoutes");
const scholarshipRoutes = require("./routes/scholarshipRoutes");

app.use(userRoutes);
app.use(scholarshipRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});



























