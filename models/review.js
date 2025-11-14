
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book"
    },
    member: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Member"
    },
    reviewText: String
});

module.exports = mongoose.model("Review", reviewSchema);