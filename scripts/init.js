// Initialize data from data.json into localStorage on first visit
async function initializeData() {
  try {
    // Check if data already exists in localStorage
    const existingBooks = localStorage.getItem("books");
    const existingUsers = localStorage.getItem("users");
    
    if (!existingBooks || !existingUsers) {
      // Fetch data from data.json
      const response = await fetch("data.json");
      if (!response.ok) {
        console.error("Failed to load data.json");
        return;
      }
      
      const data = await response.json();
      
      // Store in localStorage
      if (data.books) {
        localStorage.setItem("books", JSON.stringify(data.books));
      }
      if (data.users) {
        localStorage.setItem("users", JSON.stringify(data.users));
      }
      if (!localStorage.getItem("history")) {
        localStorage.setItem("history", JSON.stringify([]));
      }
      
      console.log("Data initialized from data.json");
    }
  } catch (error) {
    console.error("Error initializing data:", error);
  }
}

// Run initialization when script loads
initializeData();
