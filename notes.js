const stickyGo = document.getElementById("stickygo");
const openNotes = document.getElementById("open-notes");
const closeNotes = document.getElementById("close-notes");

openNotes.addEventListener("click", () => {
    stickyGo.classList.add("show");

    document.body.classList.add("notes-open");
});

function closeNotesclose() {
    stickyGo.classList.remove("show");
    document.body.classList.remove("notes-open");
}

closeNotes.addEventListener("click", closeNotesclose);

stickyGo.addEventListener("click", event => {
    if (event.target === stickyGo) {
        stickyGo.classList.remove("show");
        document.body.classList.remove("notes-open");
    }
});

const stickyForm = document.getElementById("sticky-form");

stickyForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("note-name").value.trim();
    const email = document.getElementById("note-email").value.trim();
    const type = document.getElementById("note-type").value;
    const message = document.getElementById("note-message").value.trim();

    // Prevent blank submissions
    if (!name || !type || !message) {
        alert("Please fill in all required fields! ♡");
        return;
    }

    const newNote = {
        id: Date.now(),
        name,
        email,
        type,
        message,
        date: new Date().toLocaleDateString()
    };

    let savedNotes = [];
    try {
        savedNotes = JSON.parse(
            localStorage.getItem("stickyNotes") || "[]"
        );
    } catch (error) {
        console.error("Could not read sticky notes:", error);
    }

    savedNotes.unshift(newNote);

    try {
        localStorage.setItem("stickyNotes", JSON.stringify(savedNotes));
        stickyForm.reset();
        closeNotesclose();
        alert("Your sticky note has been pinned! ♡");
    } catch (error) {
        alert("Unable to save your sticky note.");
    }
});