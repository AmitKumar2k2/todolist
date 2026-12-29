const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    discription: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Note", notesSchema);