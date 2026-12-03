const music = document.getElementById("bg-music");
const musicButton = document.getElementById("music-button");
const dropdown = document.getElementById("music-dropdown");

const playToggle = document.getElementById("play-toggle");
const playIcon = document.getElementById("play-icon");
const playText = document.getElementById("play-text");

const currentSong = document.getElementById("current-song");
const musicStatus = document.getElementById("music-status");

const songOptions = document.querySelectorAll(".song-option");

/* MUSIC SETTINGS */
music.volume = 0.5;
music.loop = true;

const MUSIC_KEY = "salamasim-music";

let shouldResume = false;

/* SAVE MUSIC PROGRESS */
function saveMusicState() {

    const selectedSong = music.getAttribute("src") ||
        music.querySelector("source")?.getAttribute("src");

    const musicState = {
        song: selectedSong,
        time: music.currentTime || 0,
        playing: !music.paused
    };

    sessionStorage.setItem(
        MUSIC_KEY,
        JSON.stringify(musicState)
    );
}

/* UPDATE MUSIC PLAYER UI */
function updateMusicUI() {

    if (music.paused) {

        playIcon.textContent = "▶";
        playText.textContent = "Play Music";
        musicStatus.textContent = "Ⅱ";

    } else {

        playIcon.textContent = "Ⅱ";
        playText.textContent = "Pause Music";
        musicStatus.textContent = "♫";

    }

}

/* PLAY MUSIC */
async function playMusic() {

    try {

        await music.play();

        shouldResume = false;

        updateMusicUI();
        saveMusicState();

    } catch (error) {

        shouldResume = true;

        updateMusicUI();
        playText.textContent = "Tap to play";

    }

}

/* RESTORE MUSIC STATE */
function restoreMusic() {
    const savedState = sessionStorage.getItem(MUSIC_KEY);
    if (!savedState) {
        const firstSong = songOptions[0];
        if (firstSong) {
            music.src = firstSong.dataset.song;
            currentSong.textContent = firstSong.dataset.title;
            songOptions.forEach(option => {
                option.classList.remove("active");
            });
            firstSong.classList.add("active");
        }
        music.load();
        shouldResume = true;
        playMusic();
        return;
    }

    /* Parse the saved state and restore the music settings */
    let state;
    try {
        state = JSON.parse(savedState);
    } catch (error) {
        sessionStorage.removeItem(MUSIC_KEY);
        restoreMusic();
        return;
    }

    shouldResume = state.playing;

    if (state.song) {

        music.src = state.song;
        music.load();

        songOptions.forEach(option => {

            const isSelected = option.dataset.song === state.song;

            option.classList.toggle("active", isSelected);

            if (isSelected) {
                currentSong.textContent = option.dataset.title;
            }

        });

    }

    // RESTORE PLAYBACK POSITION
music.addEventListener("loadedmetadata", function restorePosition() {

    if (Number.isFinite(state.time)) {

        music.currentTime = Math.min(
            state.time,
            music.duration || state.time
        );

    }

    if (shouldResume) {
        playMusic();
    } else {
        updateMusicUI();
    }

    }, { once: true });

    }

/* AUTOMATIC MUSIC RESTORE */
window.addEventListener("pageshow", restoreMusic);


/* START AFTER USER INTERACTION */
document.addEventListener("pointerdown", function startMusic() {

    if (shouldResume && music.paused) {
        playMusic();
    }

});

/* OPEN / CLOSE DROP-UP */
musicButton.addEventListener("click", () => {

    dropdown.classList.toggle("show");

    musicButton.setAttribute(
        "aria-expanded",
        dropdown.classList.contains("show")
    );

});

/* SELECT A SONG */
songOptions.forEach(option => {

    option.addEventListener("click", () => {

        const song = option.dataset.song;
        const title = option.dataset.title;

        music.src = song;
        music.load();

        music.loop = true;

        currentSong.textContent = title;

        songOptions.forEach(btn => {
            btn.classList.remove("active");
        });

        option.classList.add("active");

        shouldResume = false;

        playMusic();

    });

});

/* PLAY / PAUSE BUTTON */
playToggle.addEventListener("click", () => {

    if (music.paused) {

        shouldResume = false;
        playMusic();

    } else {

        shouldResume = false;

        music.pause();

        updateMusicUI();
        saveMusicState();

    }

});

/* SAVE PLAYBACK POSITION */
music.addEventListener("timeupdate", saveMusicState);

music.addEventListener("play", () => {
    updateMusicUI();
    saveMusicState();
});

music.addEventListener("pause", () => {
    updateMusicUI();
    saveMusicState();
});

/* SAVE BEFORE LEAVING PAGE */
window.addEventListener("pagehide", saveMusicState);