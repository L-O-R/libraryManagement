// This code goes into app.js, right after our Book class definition
import Book from "./book.js";

class Library {
  // The 'constructor' for our Library.
  // It runs when we say "new Library(...)"
  constructor(libraryName) {
    this.name =
      libraryName || "The Community Digital Library"; // Default name if none given
    this.books = []; // An empty shelf (array) ready to hold our Book objects!
  }

  // We'll add "actions" (methods) for our Library here soon!
  // Like, how to add a book to the 'books' array, how to find a book, etc.
  //   @params => object
  addBook(bookObjectToAdd) {
    // First, let's make sure we're actually getting a Book object!
    if (!(bookObjectToAdd instanceof Book)) {
      console.error(
        "Hey! You tried to add something that isn't a Book object!"
      );
      return; // Stop here if it's not a Book
    }

    // Now, let's see if a book with this ISBN is already on our shelves
    // We'll need a little helper method for this soon, called findBookByISBN()
    // For now, let's imagine we have it:
    // const existingBook = this.findBookByISBN(
    //   bookObjectToAdd.isbn
    // );

    // if (false) {
    // Aha! We already have this book. Let's just add to its quantity.
    //   existingBook.quantity += bookObjectToAdd.quantity;
    //   console.log(
    //     `We found "${existingBook.title}"! Updated its quantity. New total: ${existingBook.quantity} copies.`
    //   );
    // } else {
    // It's a brand new book for our library! Add it to our 'books' array.
    this.books.push(bookObjectToAdd);

    console.log(
      `"${bookObjectToAdd.title}" has been successfully added to the ${this.name} library!`
    );
    // }
  }
}

export default Library;
