const mongoose = require("mongoose");

const nootSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const NoteModel = mongoose.model("note", nootSchema);

module.exports = NoteModel;
