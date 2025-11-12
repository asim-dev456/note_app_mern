const express = require("express");
const router = express.Router();
const {
  addNote,
  getNotes,
  updateNote,
  deleteNote,
} = require("../controller/noteController");

router.post("/addnote", addNote);
router.get("/getnotes", getNotes);
router.put("/updatenote/:id", updateNote);
router.delete("/deletenote/:id", deleteNote);

module.exports = router;
