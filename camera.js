const cameraPic = document.getElementById("camera-pic");
const openCamera = document.getElementById("open-camera");
const closeCamera = document.getElementById("close-camera");
const placeholder = document.getElementById("camera-placeholder");

const video = document.getElementById("camera-video");
const canvas = document.getElementById("camera-canvas");
const context = canvas.getContext("2d");

const startButton = document.getElementById("start-camera");
const takeButton = document.getElementById("take-photo");
const saveButton = document.getElementById("save-photo");
const tryAgainButton = document.getElementById("try-again");
const cameraStatus = document.getElementById("camera-status");

let cameraStream = null;
let capturedPhoto = null;

function setStatus(message) {
    cameraStatus.textContent = message;
}

/* Reset the camera view */
function resetCameraView() {
    capturedPhoto = null;
    canvas.style.display = "none";
    video.style.display = "block";
    placeholder.style.display = "block";
    takeButton.style.display = "block";
    tryAgainButton.style.display = "none";
}

/* Stop the camera stream and reset the view */
function stopCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }

    video.srcObject = null;
    video.classList.add("camera-off");
    startButton.style.display = "block";
    resetCameraView();
}

/* Close the camera overlay and stop the camera */
function closeCameraOverlay() {
    cameraPic.classList.remove("show");
    document.body.classList.remove("camera-open");
    stopCamera();
    setStatus("Allow camera access to begin.");
}

/* Open the camera overlay when the open button is clicked */
openCamera.addEventListener("click", () => {
    cameraPic.classList.add("show");
    document.body.classList.add("camera-open");
});

/* Start the camera stream */
startButton.addEventListener("click", async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
        setStatus("Camera access is not supported in this browser.");
        return;
    }

    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user" },
            audio: false
        });

        video.srcObject = cameraStream;
        video.classList.remove("camera-off");
        video.style.display = "block";
        placeholder.style.display = "block";
        canvas.style.display = "none";
        startButton.style.display = "none";
        takeButton.style.display = "block";
        setStatus("Camera is ready!");
    } catch (error) {
        setStatus("Camera access was denied or unavailable.");
    }
});

/* Capture a photo from the video stream */
takeButton.addEventListener("click", () => {
    if (!cameraStream || video.videoWidth === 0) {
        setStatus("Please open the camera first!");
        return;
    }

    const width = video.videoWidth;
    const height = video.videoHeight;
    const frame = 20;

    canvas.width = width + frame * 2;
    canvas.height = height + frame * 2;

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(video, frame, frame, width, height);

    capturedPhoto = canvas.toDataURL("image/jpeg", 0.75);

    video.style.display = "none";
    canvas.style.display = "block";
    takeButton.style.display = "none";
    tryAgainButton.style.display = "inline-block";
    setStatus("Your photo is ready! ♡");
});

/* Allow the user to retake the photo */
tryAgainButton.addEventListener("click", () => {
    resetCameraView();
    setStatus("Take another photo!");
});

/* Save the captured photo to localStorage and trigger a download */
saveButton.addEventListener("click", () => {
    if (!capturedPhoto) {
        setStatus("Take a photo first!");
        return;
    }

    let photos = [];
    try {
        photos = JSON.parse(
            localStorage.getItem("cameraEntries") || "[]"
        );
    } catch (error) {
        console.error("Could not read saved photos:", error);
    }

    photos.unshift({
        id: Date.now(),
        image: capturedPhoto,
        date: new Date().toLocaleDateString()
    });

    /* Save the updated photos array to localStorage */
    localStorage.setItem("cameraEntries", JSON.stringify(photos));

    const downloadLink = document.createElement("a");
    downloadLink.href = capturedPhoto;
    downloadLink.download = "my-photo.jpg";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    resetCameraView();
    setStatus("Photo saved! ♡");
});

/* Close the camera overlay when the close button is clicked */
closeCamera.addEventListener("click", closeCameraOverlay);

cameraPic.addEventListener("click", event => {
    if (event.target === cameraPic) {
        closeCameraOverlay();
    }
});