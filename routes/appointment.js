const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/book", (req, res) => {
  const { user_id, doctor_name, date } = req.body;

  const sql = "INSERT INTO appointments (user_id, doctor_name, date) VALUES (?, ?, ?)";
  db.query(sql, [user_id, doctor_name, date], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send("Appointment Booked");
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM appointments", (err, result) => {
    res.send(result);
  });
});

module.exports = router;