const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const logs = document.getElementById("logs");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

/* display notes */

function displayNotes(){

  notesContainer.innerHTML = "";

  notes.forEach((note,index)=>{

    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    const noteText = document.createElement("span");
    noteText.classList.add("note-text");

    if(note.locked){
      noteText.textContent = "🔒 ENCRYPTED NOTE";
    }

    else{
      noteText.textContent = note.text;
    }

    const buttonsDiv = document.createElement("div");
    buttonsDiv.classList.add("note-buttons");

    /* lock button */

    const lockBtn = document.createElement("button");

    lockBtn.classList.add("lock-btn");

    lockBtn.textContent = note.locked ? "UNLOCK" : "LOCK";

    lockBtn.addEventListener("click",()=>{

      notes[index].locked = !notes[index].locked;

      saveNotes();
      displayNotes();

      logs.innerHTML = `
      <p>[SYSTEM]</p>
      <p>Vault encryption updated...</p>
      `;
    });

    /* delete button */

    const deleteBtn = document.createElement("button");

    deleteBtn.classList.add("delete-btn");

    deleteBtn.textContent = "DELETE";

    deleteBtn.addEventListener("click",()=>{

      notes.splice(index,1);

      saveNotes();
      displayNotes();

      logs.innerHTML = `
      <p>[WARNING]</p>
      <p>Secure note deleted...</p>
      `;
    });

    buttonsDiv.appendChild(lockBtn);
    buttonsDiv.appendChild(deleteBtn);

    noteDiv.appendChild(noteText);
    noteDiv.appendChild(buttonsDiv);

    notesContainer.appendChild(noteDiv);

  });

}

/* save */

function saveNotes(){
  localStorage.setItem("notes",JSON.stringify(notes));
}

/* add */

addBtn.addEventListener("click",()=>{

  const text = noteInput.value.trim();

  if(text === ""){
    return;
  }

  notes.push({
    text:text,
    locked:false
  });

  saveNotes();
  displayNotes();

  logs.innerHTML = `
  <p>[ACCESS GRANTED]</p>
  <p>Encrypted note stored successfully...</p>
  `;

  noteInput.value = "";

});

/* start */

displayNotes();