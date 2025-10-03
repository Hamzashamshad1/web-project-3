// Select all cards and lists
const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

// Add drag events to cards
cards.forEach(card => {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
});

// Add drag/drop events to lists
lists.forEach(list => {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
});

// Functions for dragging cards
function dragStart(e) {
  e.dataTransfer.setData("text/plain", this.id); // store dragged card's id
  setTimeout(() => this.classList.add("hide"), 0); // hide card while dragging
}

function dragEnd() {
  this.classList.remove("hide"); // show card again when drag ends
}

// Functions for lists
function dragOver(e) {
  e.preventDefault(); // allow dropping
}

function dragEnter(e) {
  e.preventDefault();
  e.currentTarget.classList.add("over"); // highlight list on hover
}

function dragLeave(e) {
  e.currentTarget.classList.remove("over"); // remove highlight when leaving
}

function dragDrop(e) {
  e.preventDefault();
  const id = e.dataTransfer.getData("text/plain"); // get dragged card id
  const card = document.getElementById(id);
  e.currentTarget.appendChild(card); // move card to this list
  e.currentTarget.classList.remove("over"); // remove highlight
}
