const currentUser = JSON.parse(localStorage.getItem("currentUser"))?.username;
if (!currentUser) {
  alert("Please log in first!");
  window.location.href = "login.html";
}

async function loadBooks() {
  let books = JSON.parse(localStorage.getItem("books")) || [];
  let history = JSON.parse(localStorage.getItem("history")) || [];

  const container = document.getElementById("booksContainer");
  container.innerHTML = "";

  books.forEach(book => {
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
      </div>
      <div class="book-actions">
        <button class="borrow-btn" data-id="${book.id}">
          ${book.status === "available" ? "Borrow" : (book.borrowedBy === currentUser ? "Return" : "Borrowed")}
        </button>
      </div>
    `;
    container.appendChild(card);
  });

  document.querySelectorAll(".borrow-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const book = books.find(b => b.id === id);

      if (book.status === "available") {
        book.status = "borrowed";
        book.borrowedBy = currentUser;

        const borrowedDate = new Date().toISOString().split("T")[0];
        const dueDateObj = new Date();
        dueDateObj.setDate(dueDateObj.getDate() + 7);
        const dueDate = dueDateObj.toISOString().split("T")[0];

        history.push({
          bookId: book.id,
          username: currentUser,
          status: "borrowed",
          borrowedDate,
          dueDate,
          returnedDate: null
        });

      } else if (book.status === "borrowed" && book.borrowedBy === currentUser) {
        book.status = "available";
        book.borrowedBy = null;

        const lastEntry = [...history].reverse().find(h => h.bookId === book.id && h.username === currentUser && h.status === "borrowed" && !h.returnedDate);
        if (lastEntry) {
          lastEntry.status = "returned";
          lastEntry.returnedDate = new Date().toISOString().split("T")[0];
        }
      } else {
        return alert(`Book is borrowed by ${book.borrowedBy}`);
      }

      localStorage.setItem("books", JSON.stringify(books));
      localStorage.setItem("history", JSON.stringify(history));

      loadBooks();
    });
  });
}

loadBooks();