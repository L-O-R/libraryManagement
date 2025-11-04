const container = document.getElementById("root");
const bookList =
  JSON.parse(localStorage.getItem("bookList")) || [];

const renderBook = () => {
  if (bookList.length <= 0) {
    container.innerHTML = `<div> 
                                    <p> 
                                        No Books available!  Add some Books
                                    </p>
                                </div>`;
  }
  container.innerHTML = "";
  bookList.forEach((bk) => {
    let div = document.createElement("div");
    div.classList = "book_card_container";
    div.innerHTML = `<div class="book_card">
        <h2>${bk.title}</h2>
    </div>`;
    container.appendChild(div);
  });
};

renderBook();
