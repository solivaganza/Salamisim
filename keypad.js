document.addEventListener("DOMContentLoaded", () => {

    const openKeypad = document.getElementById("open-keypad");
    const keypadArchive = document.getElementById("keypad-archive");
    const closeKeypad = document.getElementById("close-keypad");

    // SLIDESHOW ELEMENTS
    const gallery = document.getElementById("memory-gallery");

    const galleryImage = document.getElementById("gallery-image");
    const galleryVideo = document.getElementById("gallery-video");

    const galleryClose = document.getElementById("gallery-close");
    const galleryPrev = document.getElementById("gallery-prev");
    const galleryNext = document.getElementById("gallery-next");

    const galleryCounter = document.getElementById("gallery-counter");
    const bgMusic = document.getElementById("bg-music");

    const galleryThumbnails = document.getElementById("gallery-thumbnails");

    let currentMedia = [];
    let currentIndex = 0;
    let backgroundWasPlaying = false;

// Pause background music when a video starts
function pauseBackgroundMusic() {
    if (!bgMusic) return;

    if (!bgMusic.paused) {
        backgroundWasPlaying = true;
        bgMusic.pause();
    }
}

// Resume background music when a video pauses or ends
function resumeBackgroundMusic() {
    if (!bgMusic || !backgroundWasPlaying) return;

    backgroundWasPlaying = false;

    bgMusic.play().catch((error) => {
        console.log("Background music could not resume:", error);
    });
}

// Get all videos inside the keypad and the slideshow
const keypadVideos = keypadArchive.querySelectorAll("video");

const allVideos = [...keypadVideos, galleryVideo];

// Listen for video play, pause, and end events
allVideos.forEach((video) => {

    video.addEventListener("play", pauseBackgroundMusic);
    video.addEventListener("pause", resumeBackgroundMusic);
    video.addEventListener("ended", resumeBackgroundMusic);

});

    // STOP ALL VIDEOS IN KEYPAD
    function stopKeypadVideos() {

        const videos = keypadArchive.querySelectorAll("video");

        videos.forEach((video) => {
            video.pause();
            video.currentTime = 0;
        });

    }

    // CLOSE SLIDESHOW
   function closeGallery() {

    gallery.style.display = "none";

    galleryVideo.pause();
    galleryVideo.removeAttribute("src");
    galleryVideo.load();

    galleryImage.removeAttribute("src");

    galleryThumbnails.innerHTML = "";

    resumeBackgroundMusic();

    currentMedia = [];
    currentIndex = 0;

}

    // RESET KEYPAD ARCHIVE
    function resetKeypad() {

        // Close slideshow
        closeGallery();

        // Stop all videos
        stopKeypadVideos();

        // Collapse all date accordions
        const dateSections = keypadArchive.querySelectorAll(".memory-date");

        dateSections.forEach((section) => {
            section.open = false;
        });

    }

    // OPEN KEYPAD
    openKeypad.addEventListener("click", () => {

        keypadArchive.style.display = "flex";

        document.body.classList.add("keypad-open");

    });

    // CLOSE KEYPAD
    closeKeypad.addEventListener("click", () => {

        resetKeypad();
        keypadArchive.style.display = "none";

        document.body.classList.remove("keypad-open");



    });

    // CLICK OUTSIDE PHONE TO CLOSE
    keypadArchive.addEventListener("click", (event) => {

        if (event.target === keypadArchive) {

            resetKeypad();
            keypadArchive.style.display = "none";
            document.body.classList.remove("keypad-open");
        }

    });

// THUMBNAILS
function createThumbnails() {

    galleryThumbnails.innerHTML = "";

    currentMedia.forEach((media, index) => {

        const thumbnail = document.createElement("button");

        thumbnail.type = "button";
        thumbnail.classList.add("gallery-thumb");

        thumbnail.setAttribute("aria-label", `View memory ${index + 1}`);

        let preview;

        if (media.type === "image") {

            preview = document.createElement("img");
            preview.src = media.src;
            preview.alt = media.alt;

        } else {

            preview = document.createElement("video");
            preview.src = media.src;

            preview.muted = true;
            preview.playsInline = true;
            preview.preload = "metadata";

        }

        thumbnail.appendChild(preview);

        thumbnail.addEventListener("click", () => {
            showMedia(index);
        });

        galleryThumbnails.appendChild(thumbnail);

    });

}

    // OPEN GALLERY
    function openGallery(dateSection, clickedMedia) {

    const mediaElements = dateSection.querySelectorAll(
        ".memory-grid img, .memory-content video"
    );

    currentMedia = Array.from(mediaElements).map((element) => {

        if (element.tagName === "IMG") {

            return {
                type: "image",
                src: element.src,
                alt: element.alt
            };

        }

        const source = element.querySelector("source");

        return {
            type: "video",
            src: element.currentSrc || (source ? source.src : element.src),
            alt: "Memory video"
        };

    });

    // Stop thumbnail videos
    stopKeypadVideos();

    // Find clicked media
    currentIndex = Array.from(mediaElements).indexOf(clickedMedia);

    // Generate thumbnails
    createThumbnails();

    // Display selected media
    showMedia(currentIndex);

    gallery.style.display = "flex";

}

    // DISPLAY MEDIA
    function showMedia(index) {

    if (!currentMedia.length) return;

    currentIndex = index;

    const media = currentMedia[currentIndex];

    galleryImage.style.display = "none";

    galleryVideo.pause();
    galleryVideo.style.display = "none";

    if (media.type === "image") {

        galleryVideo.removeAttribute("src");
        galleryVideo.load();

        galleryImage.src = media.src;
        galleryImage.alt = media.alt;

        galleryImage.style.display = "block";

    } else {

        galleryImage.removeAttribute("src");

        galleryVideo.src = media.src;
        galleryVideo.style.display = "block";

        galleryVideo.load();

    }

    // Update counter
    galleryCounter.textContent =
        `${currentIndex + 1} / ${currentMedia.length}`;

    // Update active thumbnail
    const thumbnails = galleryThumbnails.querySelectorAll(".gallery-thumb");

    thumbnails.forEach((thumbnail, index) => {

        thumbnail.classList.toggle("active", index === currentIndex);

    });

    // Keep active thumbnail visible
    if (thumbnails[currentIndex]) {

        thumbnails[currentIndex].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "nearest"
        });

    }

}

    // NEXT MEDIA
    function nextMedia() {

        if (currentMedia.length === 0) return;

        currentIndex = (currentIndex + 1) % currentMedia.length;

        showMedia(currentIndex);

    }

    // PREVIOUS MEDIA
    function previousMedia() {

        if (currentMedia.length === 0) return;

        currentIndex =
            (currentIndex - 1 + currentMedia.length) % currentMedia.length;

        showMedia(currentIndex);

    }

    // CLICK PHOTO OR VIDEO
    keypadArchive.addEventListener("click", (event) => {

        const clickedMedia = event.target.closest(
            ".memory-grid img, .memory-content video"
        );

        if (!clickedMedia) return;

        const dateSection = clickedMedia.closest(".memory-date");

        if (!dateSection) return;

        openGallery(dateSection, clickedMedia);

    });

    // GALLERY BUTTONS
    galleryNext.addEventListener("click", nextMedia);

    galleryPrev.addEventListener("click", previousMedia);

    // CLOSE GALLERY BUTTON
    galleryClose.addEventListener("click", closeGallery);


    // CLICK OUTSIDE GALLERY TO CLOSE
    gallery.addEventListener("click", (event) => {

        if (event.target === gallery) {
            closeGallery();
        }

    });

    // KEYBOARD CONTROLS
    document.addEventListener("keydown", (event) => {

        if (gallery.style.display === "flex") {

            if (event.key === "ArrowRight") {
                nextMedia();
            }

            if (event.key === "ArrowLeft") {
                previousMedia();
            }

            if (event.key === "Escape") {
                closeGallery();
            }

        } else if (keypadArchive.style.display === "flex") {

            if (event.key === "Escape") {

                resetKeypad();
                keypadArchive.style.display = "none";

            }

        }

    });

});