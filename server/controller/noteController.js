const NoteModel = require("../models/noteModel");

// add note

const addNote = async (req, res) => {
  const { title, description } = req.body;
  await NoteModel.create({
    title,
    description,
  });
  res.status(201).json({ message: "Note Created" });
};

// get notes
const getNotes = async (req, res) => {
  const notes = await NoteModel.find({});
  return res.status(200).send(notes);
};

// delete note
const deleteNote = async (req, res) => {
  const id = req.params.id;
  const Note = await NoteModel.findByIdAndDelete(id);
  res.status(200).json({ message: "Note Deleted" });
};

// update note
const updateNote = async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;
  const note = await NoteModel.findByIdAndUpdate(id, {
    title,
    description,
  });
  res.status(200).json({ message: "Note Edited" });
};

module.exports = { addNote, getNotes, deleteNote, updateNote };
