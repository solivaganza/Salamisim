const songDed = document.getElementById("songded");
const openSong = document.getElementById("open-song");
const closeSong = document.getElementById("close-song");
const songForm = document.getElementById("song-form");

function closeSongDedication() {
    songDed.classList.remove("show");
    document.body.classList.remove("song-open");
}

openSong.addEventListener("click", () => {
    songDed.classList.add("show");
    document.body.classList.add("song-open");
});

closeSong.addEventListener("click", closeSongDedication);

songDed.addEventListener("click", event => {
    if (event.target === songDed) {
        closeSongDedication();
    }
});

songForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(songForm);
    const answers = {};

    formData.forEach((value, key) => {
        answers[key] = value.trim();
    });

    if (Object.values(answers).some(value => value === "")) {
        alert("Please complete all the fields! ♡");
        return;
    }

    if (!confirm("Submit your song dedication? ♡")) {
        return;
    }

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