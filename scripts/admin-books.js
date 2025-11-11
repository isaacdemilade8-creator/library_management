async function loadBooks() {
  let books = JSON.parse(localStorage.getItem("books")) || [];
  let history = JSON.parse(localStorage.getItem("history")) || [];

  const container = document.getElementById("booksContainer");
  container.innerHTML = "";

  books.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.innerHTML = `
      <div class="book-cover">
        ${book.cover ? `<img src="${book.cover}" alt="${book.title}" />` : ""}
      </div>
      <div class="book-info">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
        <p class="status ${book.status}">${book.status}</p>
        <p class="borrowed-by">${book.borrowedBy ? "Borrowed by: " + book.borrowedBy : ""}</p>
      </div>
      <div class="book-actions">
        <button class="borrow" data-id="${book.id}">${book.status === "available" ? "Borrow" : "Return"}</button>
        <button class="edit" data-id="${book.id}">Edit</button>
        <button class="delete" data-id="${book.id}">Delete</button>
      </div>
    `;
    container.appendChild(card);
  });

  document.querySelectorAll(".borrow").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const book = books.find(b => b.id === id);
      
      if (book.status === "available") {
        const username = prompt("Enter username borrowing this book:");
        if (!username) return alert("Borrow cancelled.");

        book.status = "borrowed";
        book.borrowedBy = username;

        const borrowedDate = new Date().toISOString().split("T")[0];
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 7); // 7-day loan
        const due = dueDate.toISOString().split("T")[0];

        history.push({
          bookId: book.id,
          username,
          status: "borrowed",
          borrowedDate,
          dueDate: due,
          returnedDate: null
        });

      } else if (book.status === "borrowed") {
        book.status = "available";
        const username = book.borrowedBy;
        book.borrowedBy = null;

        const lastEntry = [...history].reverse().find(h => h.bookId === book.id && h.username === username && h.status === "borrowed" && !h.returnedDate);
        if (lastEntry) {
          lastEntry.status = "returned";
          lastEntry.returnedDate = new Date().toISOString().split("T")[0];
        }
      }

      localStorage.setItem("books", JSON.stringify(books));
      localStorage.setItem("history", JSON.stringify(history));

      loadBooks();
    });
  });

  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      books = books.filter(b => b.id !== id);
      localStorage.setItem("books", JSON.stringify(books));
      loadBooks();
    });
  });

  document.querySelectorAll(".edit").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = parseInt(btn.dataset.id);
    const book = books.find(b => b.id === id);
    if (!book) return alert("Book not found!");

    const newTitle = prompt("Edit title:", book.title);
    if (newTitle === null) return;

    const newAuthor = prompt("Edit author:", book.author);
    if (newAuthor === null) return;

    const newCover = prompt("Edit cover URL:", book.cover || "");
    if (newCover === null) return;

    const newStatus = prompt("Edit status (available/borrowed):", book.status);
    if (newStatus === null) return;

    book.title = newTitle.trim() || book.title;
    book.author = newAuthor.trim() || book.author;
    book.cover = newCover.trim();
    book.status = (newStatus.trim() === "borrowed") ? "borrowed" : "available";

    localStorage.setItem("books", JSON.stringify(books));
    loadBooks();
  });
});
document.querySelectorAll(".edit").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = parseInt(btn.dataset.id);
    const book = books.find(b => b.id === id);
    if (!book) return alert("Book not found!");

    const newTitle = prompt("Edit title:", book.title);
    if (newTitle === null) return;

    const newAuthor = prompt("Edit author:", book.author);
    if (newAuthor === null) return;

    const newCover = prompt("Edit cover URL:", book.cover || "");
    if (newCover === null) return;

    const newStatus = prompt("Edit status (available/borrowed):", book.status);
    if (newStatus === null) return;

    book.title = newTitle.trim() || book.title;
    book.author = newAuthor.trim() || book.author;
    book.cover = newCover.trim();
    book.status = (newStatus.trim() === "borrowed") ? "borrowed" : "available";

    localStorage.setItem("books", JSON.stringify(books));
    loadBooks();
  });
});
}

loadBooks();