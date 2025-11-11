async function loadUsers() {
  let users = JSON.parse(localStorage.getItem("users"));

  if (!users) {
    const res = await fetch("../data.json");
    const data = await res.json();
    users = data.users;
    localStorage.setItem("users", JSON.stringify(users));
  }

  const container = document.getElementById("usersContainer");
  container.innerHTML = "";

  const table = document.createElement("table");
  table.innerHTML = `
    <thead>
      <tr>
        <th>Username</th>
        <th>Role</th>
        <th>Borrowed Books</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector("tbody");

  users.forEach(user => {
    const books = JSON.parse(localStorage.getItem("books")) || [];
    const borrowed = books.filter(b => b.borrowedBy === user.username)
                          .map(b => `${b.title} (Due: ${b.dueDate || "N/A"})`)
                          .join(", ") || "None";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.username}</td>
      <td>${user.role}</td>
      <td>${borrowed}</td>
      <td>
        <button class="edit action-btn" data-username="${user.username}">Edit</button>
        <button class="delete action-btn" data-username="${user.username}">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  container.appendChild(table);

  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const username = btn.dataset.username;
      if (confirm(`Delete user "${username}"?`)) {
        users = users.filter(u => u.username !== username);
        localStorage.setItem("users", JSON.stringify(users));
        loadUsers();
      }
    });
  });

document.querySelectorAll(".edit").forEach(btn => {
  btn.addEventListener("click", () => {
    const username = btn.dataset.username;
    const user = users.find(u => u.username === username);
    if (!user) return alert("User not found!");

    const newUsername = prompt("Edit username:", user.username);
    if (newUsername === null) return;

    const newRole = prompt("Edit role (admin/user):", user.role);
    if (newRole === null) return;

    user.username = newUsername.trim() || user.username;
    user.role = newRole.trim() || user.role;

    localStorage.setItem("users", JSON.stringify(users));
    loadUsers();
  });
});

  renderCharts(users);
}

loadUsers();

function renderCharts(users) {

  const usersWithBorrowedBooks = users.filter(user => user.borrowedBooks && user.borrowedBooks.length > 0).length;
  const usersWithoutBorrowedBooks = users.length - usersWithBorrowedBooks;

  const allBooks = JSON.parse(localStorage.getItem("books")) || [];
  const borrowedBooksCount = allBooks.filter(book => book.status === "borrowed").length;
  const availableBooksCount = allBooks.length - borrowedBooksCount;

  new Chart(document.getElementById("usersChart"), {
    type: "pie",
    data: {
      labels: ["Borrowed", "Not Borrowed"],
      datasets: [{
        data: [usersWithBorrowedBooks, usersWithoutBorrowedBooks],
        backgroundColor: ["#4CAF50", "#FF9800"]
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });

  new Chart(document.getElementById("booksChart"), {
    type: "pie",
    data: {
      labels: ["Borrowed Books", "Available Books"],
      datasets: [{
        data: [borrowedBooksCount, availableBooksCount],
        backgroundColor: ["#2196F3", "#9E9E9E"]
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });
}
