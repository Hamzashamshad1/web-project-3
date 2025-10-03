// Select all cards and lists
const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

// Function to make cards draggable
function makeCardDraggable(card) {
  card.setAttribute("draggable", true);
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
}

// Initialize existing cards
cards.forEach(makeCardDraggable);

// Add drag/drop events to all lists
lists.forEach(list => {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
});

// Only for To Do list (id="list1") add input + button
const todoList = document.getElementById("list1");
const input = document.createElement("input");
input.type = "text";
input.placeholder = "New card...";
input.classList.add("card-input");

const button = document.createElement("button");
button.textContent = "Add Card";
button.classList.add("add-card-btn");

todoList.appendChild(input);
todoList.appendChild(button);

// Add event to create a new card
button.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  const newCard = document.createElement("div");
  newCard.classList.add("card");
  newCard.textContent = text;
  newCard.id = "card-" + Date.now(); // unique ID

  makeCardDraggable(newCard);
  todoList.insertBefore(newCard, input); // insert above input box
  input.value = ""; // clear input
});

// Drag functions
function dragStart(e) {
  e.dataTransfer.setData("text/plain", this.id);
  setTimeout(() => this.classList.add("hide"), 0);
}

function dragEnd() {
  this.classList.remove("hide");
}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
  e.currentTarget.classList.add("over");
}

function dragLeave(e) {
  e.currentTarget.classList.remove("over");
}

function dragDrop(e) {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain");
  const card = document.getElementById(id);
  e.currentTarget.insertBefore(card, e.currentTarget.querySelector(".card-input") || null);
  e.currentTarget.classList.remove("over");
}

