document.addEventListener("DOMContentLoaded", () => {

    /*TAB NAVIGATION*/
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedTab = button.dataset.tab;

            tabButtons.forEach(tab => {
                tab.classList.remove("active");
            });

            tabContents.forEach(content => {
                content.classList.remove("active");
            });

            button.classList.add("active");

            document.getElementById(selectedTab)
                .classList.add("active");

        });

    });

    /*HELPER FUNCTIONS*/
    function getSavedData(key, fallback) {

        try {
            return JSON.parse(localStorage.getItem(key)) || fallback;
        } catch (error) {
            console.error("Error retrieving " + key, error);
            return fallback;
        }

    }

    function createEmptyMessage(container, message) {

        container.innerHTML = "";

        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = message;

        container.appendChild(empty);

    }

    function createCard(title, date) {

        const card = document.createElement("article");
        card.className = "memory-card";

        const heading = document.createElement("h3");
        heading.textContent = title;

        card.appendChild(heading);

        if (date) {
            const dateText = document.createElement("span");
            dateText.className = "memory-date";
            dateText.textContent = date;

            card.appendChild(dateText);
        }

        return card;

    }

    function addAnswer(card, label, value) {

        const paragraph = document.createElement("p");

        paragraph.textContent = label + ": " + value;

        card.appendChild(paragraph);

    }

    /*SLAMBOOK ENTRIES*/
    function displaySlambook() {

        const container = document.getElementById("slambook-list");

        const entries = getSavedData("slambookEntries", {});

        container.innerHTML = "";

        const categories = Object.keys(entries);

        if (categories.length === 0) {
            createEmptyMessage(container, "No slambook entries yet. ♡");
            return;
        }

        categories.forEach(category => {

            const entry = entries[category];

            const card = createCard(
                category,
                entry.submittedAt
                    ? new Date(entry.submittedAt).toLocaleString()
                    : ""
            );

            const answers = entry.answers || {};

            Object.entries(answers).forEach(([question, answer]) => {
                addAnswer(card, question, answer);
            });

            container.appendChild(card);

        });

    }

    /*MESSAGES*/
    function displayMessages() {

        const container = document.getElementById("messages-list");

        const notes = getSavedData("stickyNotes", []);

        container.innerHTML = "";

        if (notes.length === 0) {
            createEmptyMessage(container, "No messages have been left yet. ♡");
            return;
        }

        notes.forEach(note => {

            const card = createCard(
                note.name || "Anonymous",
                note.date || ""
            );

            if (note.email) {
                addAnswer(card, "Email", note.email);
            }

            addAnswer(card, "Type", note.type || "Message");

            const message = document.createElement("p");
            message.textContent = note.message || "";

            card.appendChild(message);

            container.appendChild(card);

        });

    }

    /*SONG DEDICATIONS*/
    function displaySongs() {

        const container = document.getElementById("songs-list");

        const songs = getSavedData("songDedications", []);

        container.innerHTML = "";

        if (songs.length === 0) {
            createEmptyMessage(container, "No song dedications yet. ♡");
            return;
        }

        songs.forEach(song => {

            const card = createCard(
                song.recipient
                    ? "Dedicated to " + song.recipient
                    : "Song Dedication",
                song.date || ""
            );

            addAnswer(card, "From", song.name || "Anonymous");
            addAnswer(card, "Song", song.song || "Unknown");
            addAnswer(card, "Artist", song.artist || "Unknown");

            const message = document.createElement("p");
            message.textContent = song.message || "";

            card.appendChild(message);

            container.appendChild(card);

        });

    }

    /*PHOTOGRAPHS*/
    function displayPhotos() {

        const container = document.getElementById("photos-list");

        const photos = getSavedData("cameraEntries", []);

        container.innerHTML = "";

        if (photos.length === 0) {
            createEmptyMessage(container, "No photographs saved yet. ♡");
            return;
        }

        photos.forEach(photo => {

            const card = document.createElement("article");
            card.className = "photo-card";

            const image = document.createElement("img");

            image.src = photo.image;
            image.alt = "Saved photograph";
            image.loading = "lazy";

            const date = document.createElement("p");
            date.textContent = photo.date || "A little memory ♡";

            card.appendChild(image);
            card.appendChild(date);

            container.appendChild(card);

        });

    }

    /*DISPLAY EVERYTHING*/ 
    displaySlambook();
    displayMessages();
    displaySongs();
    displayPhotos();

});