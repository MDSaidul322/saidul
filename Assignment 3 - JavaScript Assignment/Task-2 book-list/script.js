const bookName = document.getElementById("bookName");
const authorName = document.getElementById("authorName");
const addBookBtn = document.getElementById("addBookBtn");
const bookTableBody = document.getElementById("bookTableBody");

// localStorage থেকে data load
let books = JSON.parse(localStorage.getItem("books")) || [];

// বইগুলো display করার ফাংশন
function displayBooks() {
 bookTableBody.innerHTML = "";

 books.forEach((book, index) => {
   const tr = document.createElement("tr");

   tr.innerHTML = `
     <td>${book.name}</td>
     <td>${book.author}</td>
     <td><button class="delete-btn" data-index="${index}">Delete</button></td>
   `;

   bookTableBody.appendChild(tr);
 });
}

// localStorage update করার ফাংশন
function saveToLocalStorage() {
 localStorage.setItem("books", JSON.stringify(books));
}

// Add Book button click
addBookBtn.addEventListener("click", function () {
 const name = bookName.value.trim();
 const author = authorName.value.trim();

 // Validation
 if (name === "" || author === "") {
   alert("Please fill in both fields!");
   return;
 }

 const newBook = {
   name: name,
   author: author
 };

 books.push(newBook);

 saveToLocalStorage();
 displayBooks();

 bookName.value = "";
 authorName.value = "";
});

// Delete button event (Event Delegation / Bubbling)
bookTableBody.addEventListener("click", function (e) {
 if (e.target.classList.contains("delete-btn")) {
   const index = e.target.getAttribute("data-index");

   books.splice(index, 1);
   saveToLocalStorage();
   displayBooks();
 }
});

// page load হলে data show করবে
displayBooks();
