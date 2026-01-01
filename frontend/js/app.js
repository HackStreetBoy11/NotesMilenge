// 1. Fake notes data (temporary)
const notes = [
  {
    id: 1,
    subject: "Math",
    topic: "Trigonometry",
    image: "https://via.placeholder.com/300x200"
  },
  {
    id: 2,
    subject: "Physics",
    topic: "Laws of Motion",
    image: "https://via.placeholder.com/300x200"
  },
  {
    id: 3,
    subject: "Chemistry",
    topic: "Organic Basics",
    image: "https://via.placeholder.com/300x200"
  }
];

const container = document.getElementById("notes-container");

function renderNotes(notesArray){
    container.innerHTML = ""; // clear previous content

    notesArray.forEach(note=>{
        const card = document.createElement("div");
        card.className = "note-card";

        card.innerHTML = `<img src="${note.image}" alt="${note.topic}" width="100%">
        <h3>${note.subject}</h3>
        <p>${note.topic}</p>`
        container.appendChild(card);
    });

}

renderNotes(notes);