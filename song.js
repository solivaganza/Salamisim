const songDed = document.getElementById("songded");
const openSong = document.getElementById("open-song");
const closeSong = document.getElementById("close-song");
const songForm = document.getElementById("song-form");

/*open song dedication overlay when the open button is clicked */
openSong.addEventListener("click", () => {
    songDed.classList.add("show");
    document.body.classList.add("song-open");
});

/* Function to close the song dedication overlay */
function closeSongDedication() {
    songDed.classList.remove("show");
    document.body.classList.remove("song-open");
}

closeSong.addEventListener("click", closeSongDedication);

songDed.addEventListener("click", event => {
    if (event.target === songDed) {
        closeSongDedication();
    }
});

/* Handle the submission of the song dedication form */
songForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(songForm);
    const answers = {};

    formData.forEach((value, key) => {
        answers[key] = value.trim();
    });

    /* Validate that all fields are filled out */
    if (Object.values(answers).some(value => value === "")) {
        alert("Please complete all the fields! ♡");
        return;
    }

    /* Confirm submission with the user */
    if (!confirm("Submit your song dedication? ♡")) {
        return;
    }

    /*create a new dedication*/
    const newDedication = {
        id: Date.now(),
        ...answers,
        date: new Date().toLocaleDateString()
    };

    let dedications = [];
    try {
        dedications = JSON.parse(
            localStorage.getItem("songDedications") || "[]"
        );
    } catch (error) {
        console.error("Could not read song dedications:", error);
    }

    dedications.unshift(newDedication);

    try {
        localStorage.setItem("songDedications", JSON.stringify(dedications));
        songForm.reset();
        closeSongDedication();
        alert("Your song dedication has been saved! ♡");
    } catch (error) {
        alert("Unable to save your song dedication.");
    }
});