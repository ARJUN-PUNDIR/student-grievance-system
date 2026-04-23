const express = require("express");
const Grievance = require("../models/Grievance");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create
router.post("/", auth, async (req, res) => {
  const grievance = new Grievance(req.body);
  await grievance.save();
  res.json(grievance);
});

// Get all
router.get("/", auth, async (req, res) => {
  const data = await Grievance.find();
  res.json(data);
});

// Update
router.put("/:id", auth, async (req, res) => {
  const updated = await Grievance.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;