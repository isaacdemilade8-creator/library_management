// Get logged-in username
const currentUser = JSON.parse(localStorage.getItem("currentUser"))?.username;
if (!currentUser) {
  alert("Please log in first!");
  window.location.href = "../login.html";
}

function loadHistory() {
  const history = JSON.parse(localStorage.getItem("history")) || [];
  const books = JSON.parse(localStorage.getItem("books")) || [];

  const container = document.getElementById("historyContainer");
  container.innerHTML = "";

  // Filter history for this user
  const userHistory = history.filter(h => h.username === currentUser);

  if (userHistory.length === 0) {
    container.innerHTML = "<p>No history available.</p>";
    return;
  }

  const table = document.createElement("table");
  table.innerHTML = `
    <thead>
      <tr>
        <th>Book</th>
        <th>Status</th>
        <th>Borrowed Date</th>
        <th>Due Date</th>
        <th>Returned Date</th>
        <th>Overdue</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector("tbody");

  userHistory.forEach(entry => {
    const book = books.find(b => b.id === entry.bookId);
    const today = new Date();
    const due = entry.dueDate ? new Date(entry.dueDate) : null;
    let overdueText = "";

    if (entry.status === "borrowed" && due && today > due) {
      const diff = Math.ceil((today - due) / (1000 * 60 * 60 * 24));
      overdueText = `${diff} day(s) overdue`;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book ? book.title : "Unknown Book"}</td>
      <td class="status ${entry.status}">${entry.status}</td>
      <td>${entry.borrowedDate || "-"}</td>
      <td>${entry.dueDate || "-"}</td>
      <td>${entry.returnedDate || "-"}</td>
      <td>${overdueText}</td>
    `;
    tbody.appendChild(row);
  });

  container.appendChild(table);
}

loadHistory();