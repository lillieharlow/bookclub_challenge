const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
    name: String,
    faveouriteBook: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book"
    }
});

module.exports = mongoose.model("Member", memberSchema);