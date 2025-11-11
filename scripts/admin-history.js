async function loadHistory() {
  // Get history and books from localStorage
  let history = JSON.parse(localStorage.getItem("history")) || [];
  const books = JSON.parse(localStorage.getItem("books")) || [];

  const container = document.getElementById("historyContainer");
  container.innerHTML = "";

  if (history.length === 0) {
    container.innerHTML = "<p>No borrow/return history available.</p>";
    return;
  }

  const table = document.createElement("table");
  table.innerHTML = `
    <thead>
      <tr>
        <th>User</th>
        <th>Book</th>
        <th>Status</th>
        <th>Borrowed Date</th>
        <th>Due Date</th>
        <th>Return Date</th>
        <th>Overdue</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  const tbody = table.querySelector("tbody");

  history.forEach(entry => {
    const book = books.find(b => b.id === entry.bookId);
    const today = new Date();
    const due = entry.dueDate ? new Date(entry.dueDate) : null;
    let overdueText = "";

    if (entry.status === "borrowed" && due && today > due) {
      const diff = Math.ceil((today - due) / (1000*60*60*24));
      overdueText = `${diff} day(s) overdue`;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.username}</td>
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