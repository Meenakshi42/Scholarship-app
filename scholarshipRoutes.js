const express = require("express");
const router = express.Router();
const Scholarship = require("../models/Scholarship");

// SHOW
router.get("/scholarship", async (req, res) => {
  const data = await Scholarship.find();
  res.render("scholarship", { data });
});

// NEW FORM
router.get("/scholarship/new", (req, res) => {
  res.render("newScholarship");
});

// CREATE
router.post("/scholarship/new", async (req, res) => {
  await Scholarship.create(req.body);
  res.redirect("/scholarship");
});

// EDIT FORM
router.get("/scholarship/:id/edit", async (req, res) => {
  const data = await Scholarship.findById(req.params.id);
  res.render("editScholarship", { data });
});

// UPDATE (holder NOT editable)
router.post("/scholarship/:id/edit", async (req, res) => {
  const { percentage } = req.body;
  await Scholarship.findByIdAndUpdate(req.params.id, { percentage });
  res.redirect("/scholarship");
});

module.exports = router;