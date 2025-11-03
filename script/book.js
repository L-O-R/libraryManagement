// This code goes into app.js

class Book {
  // The 'constructor' is like the instruction manual for building a new book
  // It tells JavaScript what to do when we say "new Book(...)"
  constructor(
    title,
    author,
    isbn,
    publicationYear,
    genre,
    quantity
  ) {
    // 'this' refers to the new book object we are currently creating
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.publicationYear = publicationYear || "N/A"; // If no year, just say 'N/A'
    this.genre = genre || "N/A"; // If no genre, 'N/A'
    this.quantity = parseInt(quantity) || 1; // Make sure quantity is a number, at least 1

    // A little safety check: quantity can't be negative!
    if (this.quantity < 0) {
      this.quantity = 1;
    }

    this.borrowedCopies = 0; // Every new book starts with 0 copies borrowed
  }

  // We'll add some "actions" (methods) for our books here soon!
  // Like, how to check available copies, how to borrow, how to return...
}

export default Book;
