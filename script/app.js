import bk from "./book.js";
import Library from "./library.js";

const form = document.getElementById("add_book_form");

let MyLib = new Library("General");

console.log(MyLib);

form.addEventListener("submit", addBook);

function addBook(event) {
  event.preventDefault();
  console.log(event);
  let bookTitle = event.target[0].value;
  let bookAuthor = event.target[1].value;
  let publishYear = event.target[2].value;
  let quantity = event.target[3].value;
  let genre = event.target[4].value;
  let isbn = event.target[5].value;

  let book1 = new bk(
    bookTitle,
    bookAuthor,
    isbn,
    publishYear,
    genre,
    quantity
  );

  MyLib.addBook(book1);
}
