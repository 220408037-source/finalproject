

// ===== LOCAL STORAGE KEYS =====
const TASKS_KEY = "tasks";
const NOTES_KEY = "notes";


// ===== TASKS (CLEAN & WORKING) =====

const addButton = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li span").forEach(span => {
    tasks.push(span.textContent);
  });
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function createTask(taskText) {
  const li = document.createElement("li");
  li.classList.add("card", "task-item");

  const span = document.createElement("span");
  span.textContent = taskText;

  const checkbox = document.createElement("input");
checkbox.type = "checkbox";

checkbox.addEventListener("change", () => {
  li.classList.toggle("completed");
  updateProgress(); 
  saveTasks();
});


  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  editBtn.onclick = () => {
    if (editBtn.textContent === "Edit") {
      taskInput.placeholder = span.textContent;
      editBtn.textContent = "Save";
    } else {
     span.textContent = taskInput.value || taskInput.placeholder;
     taskInput.value = "";
     taskInput.placeholder = "Enter task";
     editBtn.textContent = "Edit";
     saveTasks();
    }
  };

  li.append(
  checkbox,
  span,
  document.createTextNode(" "),
  editBtn,
  document.createTextNode(" "),
  deleteBtn
);

  taskList.appendChild(li);
}

if (addButton) {
  addButton.onclick = () => {
    if (taskInput.value === "") {
      alert("Task boş olamaz");
      return;
    }
    createTask(taskInput.value);
    taskInput.value = "";
    saveTasks();
  };
}

if (taskList) {
  const storedTasks = JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");
storedTasks.forEach(createTask);
}


// ===== SAVE NOTES =====
function saveNotes() {
  const notes = [];
  document.querySelectorAll("#noteList li span").forEach(span => {
    notes.push(span.textContent);
  });
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

// ================= NOTES =================

const noteInput = document.getElementById("noteInput");
const noteList = document.getElementById("noteList");
const addNoteBtn = document.getElementById("addNoteBtn");
const noteColor = document.getElementById("noteColor");
const noteCategory = document.getElementById("noteCategory");

let draggedNote = null;

// ADD NOTE
if (addNoteBtn) {
  addNoteBtn.addEventListener("click", () => {
    const text = noteInput.value.trim();
    if (!text) return;

    createNote(text, noteColor.value, noteCategory.value);
    saveNotes();

    noteInput.value = "";
  });
}

// CREATE NOTE CARD

  function createNote(noteText) {
    if (!noteList) return; { 
    const li = document.createElement("li");
    li.classList.add("note-card");
   
    const colors = ["yellow","blue","green","pink","violet","orange","grey","beige","peach"];
    li.classList.add(colors[Math.floor(Math.random() * colors.length)]);

    const span = document.createElement("span");
    span.textContent = noteText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = () => {
      li.remove();
      saveNotes();
    };

    li.append(span, deleteBtn);
    noteList.appendChild(li);
  }

  function saveNotes() {
    const notes = [];
    noteList.querySelectorAll("li span").forEach(span => {
      notes.push(span.textContent);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
  }

  
 if (noteList) {
  const storedNotes = JSON.parse(localStorage.getItem("notes") || "[]");
  storedNotes.forEach(createNote);
}
  

  const addNoteBtn = document.getElementById("addNoteBtn");
  const noteInput = document.getElementById("noteInput");

  if (addNoteBtn) {
    addNoteBtn.onclick = () => {
      if (noteInput.value.trim() === "") return;
      createNote(noteInput.value);
      noteInput.value = "";
      saveNotes();
    };
  }
}

function createNote(text, color, category) {
  const card = document.createElement("div");
  card.classList.add("note-card", "card", color);
  card.draggable = true;

  const badge = document.createElement("span");
  badge.classList.add("note-badge", category);
  badge.textContent = category;

  const p = document.createElement("p");
  p.textContent = text;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  editBtn.onclick = () => {
    const newText = prompt("Edit note:", p.textContent);
    if (newText && newText.trim()) {
      p.textContent = newText;
      saveNotes();
    }
  };

  deleteBtn.onclick = () => {
    card.remove();
    saveNotes();
  };

  card.append(badge, p, editBtn, deleteBtn);
  noteList.appendChild(card);

  addDragAndDrop(card);
}

// DRAG & DROP
function addDragAndDrop(note) {
  note.addEventListener("dragstart", () => {
    draggedNote = note;
    note.classList.add("dragging");
  });

  note.addEventListener("dragend", () => {
    draggedNote = null;
    note.classList.remove("dragging");
    saveNotes();
  });

  note.addEventListener("dragover", e => {
    e.preventDefault();
  });

  note.addEventListener("drop", () => {
    if (draggedNote && draggedNote !== note) {
      noteList.insertBefore(draggedNote, note);
    }
  });
}

// SAVE NOTES
function saveNotes() {
  const notes = [];

  document.querySelectorAll("#noteList .note-card").forEach(card => {
    notes.push({
      text: card.querySelector("p").textContent,
      color: [...card.classList].find(c =>
        ["yellow", "blue", "green", "pink"].includes(c)
      ),
      category: card.querySelector(".note-badge").textContent
    });
  });

  localStorage.setItem("notes", JSON.stringify(notes));
}

// LOAD NOTES
const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
storedNotes.forEach(n => createNote(n.text, n.color, n.category));


// ===== LOAD NOTES =====
if (noteList) {
  const storedNotes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
storedNotes.forEach(createNote);
}

// ===== DYNAMIC USER NAME (DASHBOARD) =====
const welcomeText = document.getElementById("welcomeText");

if (welcomeText) {
  const currentUser = localStorage.getItem("currentUser");

  if (currentUser) {
    welcomeText.textContent = `Hello ${currentUser}! 👋`;
  }
}

// ===== USER AVATAR LETTER =====
const userAvatar = document.getElementById("userAvatar");

if (userAvatar) {
  const currentUser = localStorage.getItem("currentUser");

  if (currentUser) {
    userAvatar.textContent = currentUser.charAt(0).toUpperCase();
  }
}

if (taskList && taskList.children.length === 0) {
  createTask("Study for exam");
  createTask("Finish web project");
  saveTasks();
}

function updateProgress() {
  const items = document.querySelectorAll("#taskList li");
  const completed = document.querySelectorAll("#taskList li.completed");

  if (!items.length) return;

  const percent = Math.round((completed.length / items.length) * 100);

  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");

  if (fill && text) {
    fill.style.width = percent + "%";
    text.textContent = `${percent}% completed`;
  }
}

document.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (!card) return;

  document.querySelectorAll(".card").forEach(c =>
    c.classList.remove("selected")
  );

  card.classList.add("selected");
});


const dashProgress = document.getElementById("dashboardProgress");

if (dashProgress) {
  setTimeout(() => {
    dashProgress.style.width = "70%";
  }, 300);
}


