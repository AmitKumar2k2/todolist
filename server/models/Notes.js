const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
    title :{
        type : String,
        requried : true
    },

    discription : {
        type: String,
        requried : true
    }
},
{
    timestamps : true
}

);  

module.exports = mongoose.model("Note", notesSchema);