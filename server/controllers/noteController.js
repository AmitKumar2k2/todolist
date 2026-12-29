const Note = require("../models/Notes");
const asyncHandler = require("../utiles/asynchandler");

const hasValidNoteFields = (title, discription) =>
    typeof title === "string" &&
    title.trim().length > 0 &&
    typeof discription === "string" &&
    discription.trim().length > 0;

const getNote = asyncHandler(async (req, res) => {
    const notes = await Note.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: notes.length,
        data: notes
    });
});

const createNote = asyncHandler(async (req, res) => {
    const { title, discription } = req.body ?? {};

    if (!hasValidNoteFields(title, discription)) {
        return res.status(400).json({
            success: false,
            message: "Title and Content are required"
        });
    }

    const note = await Note.create({ title, discription });

    res.status(201).json({
        success: true,
        data: note
    });
});

const updateNote = asyncHandler(async (req, res) => {
    const { title, discription } = req.body ?? {};

    if (!hasValidNoteFields(title, discription)) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required"
        });
    }

    const note = await Note.findByIdAndUpdate(
        req.params.id,
        {title, discription},
        {
            new: true,
            runValidators: true
        }
    );

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    res.status(200).json({
        success: true,
        data: note
    });
});

const deleteNote = asyncHandler(async (req, res) => {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Note Deleted successfully"
    });
});

module.exports = {
    getNote,
    createNote,
    updateNote,
    deleteNote
}; 