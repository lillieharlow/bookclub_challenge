const mongoose = require("mongoose");
const Member = require("./models/member");
const Book = require("./models/book");
const Review = require("./models/review");

async function run() {
    await mongoose.connect("mongodb://127.0.0.1:27017/bookclub");

    await Member.deleteMany({});
    await Book.deleteMany({});
    await Review.deleteMany({});

    console.log("Database cleared.");

    // Create 3 books
    const book1 = await Book.create({
        name: "The Great Gatsby",
        authorName: "F. Scott Fitzgerald",
        yearPublished: 1925
    });
    const book2 = await Book.create({
        name: "The Witcher",
        authorName: "Andrzej Sapkowski",
        yearPublished: 1993
    });
    const book3 = await Book.create({
        name: "Jurassic Park",
        authorName: "Michael Crichton",
        yearPublished: 1990
    });

    // Create 3 members
    const member1 = await Member.create({
        name: "Alice",
        faveouriteBook: book1._id
    });
    const member2 = await Member.create({
        name: "Bob",
        faveouriteBook: book2._id
    });
    const member3 = await Member.create({
        name: "Charlie",
        faveouriteBook: book3._id
    });

    // Create 3 reviews
    await Review.create({
        book: book1._id,
        member: member1._id,
        reviewText: "A fascinating exploration of the American Dream."
    });
    await Review.create({
        book: book2._id,
        member: member2._id,
        reviewText: "An epic fantasy series with deep lore."
    });
    await Review.create({
        book: book3._id,
        member: member3._id,
        reviewText: "A thrilling adventure into the world of dinosaurs."
    });
 
    // Log user with fave book
    const resultMember = await Member.findById(member1._id).populate("faveouriteBook");

    console.log("Member with favourite book:");
    console.log(JSON.stringify(resultMember, null, 4));

    // Use the populated favourite book from the member result
    const bookFound = resultMember.faveouriteBook;

    const reviews = await Review.find({ book: bookFound._id }).select("member reviewText");

    const bookWithReviews = {
        name: bookFound.name,
        author: bookFound.authorName,
        yearPublished: bookFound.yearPublished,
        reviews: reviews.map(r => ({
            memberID: r.member,
            reviewText: r.reviewText
        }))
    };

    console.log("Book reviews:");
    console.log(JSON.stringify(bookWithReviews, null, 4));

    await mongoose.disconnect();
}

run();