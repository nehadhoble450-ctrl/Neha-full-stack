function signup() {
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({ email, password });

  localStorage.setItem("users", JSON.stringify(users));
  alert("Signup successful!");
}

function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let found = users.find(u => u.email === email && u.password === password);

  if (found) {
    localStorage.setItem("loggedIn", email);
    alert("Login successful!");
    loadNotes();
  } else {
    alert("Invalid credentials!");
  }
}

function addNote() {
  let note = document.getElementById("noteInput").value;

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(note);

  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
}

function loadNotes() {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  let html = "";

  notes.forEach((n, i) => {
    html += `
      <div>
        ${n}
        <button onclick="deleteNote(${i})">Delete</button>
      </div>
    `;
  });

  document.getElementById("notes").innerHTML = html;
}

function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));

  loadNotes();
}

window.onload = loadNotes;
