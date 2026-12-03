const slambook = document.querySelector(".slambook");
const openButton = document.getElementById("open-slambook");
const closeButton = document.getElementById("close-slambook");
const darkOverlay = document.querySelector(".dark-overlay");

function openSlambook() {
    slambook.classList.add("show");
    document.body.classList.add("slam-open");
}

function closeSlambook() {
    slambook.classList.remove("show");
    document.body.classList.remove("slam-open");
}

openButton.addEventListener("click", openSlambook);
closeButton.addEventListener("click", closeSlambook);

slambook.addEventListener("click", event => {
    if (event.target === slambook) {
        closeSlambook();
    }
});

if (darkOverlay) {
    darkOverlay.addEventListener("click", closeSlambook);
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && slambook.classList.contains("show")) {
        closeSlambook();
    }
});

/*nagivate forms */
const forms = document.querySelectorAll(".category-form");

const prevButton = document.getElementById("prev-category");
const nextButton = document.getElementById("next-category");

const categoryTitle = document.getElementById("category-title");
const categorySubtitle = document.getElementById("category-subtitle");

const categoryNumber = document.getElementById("category-number");
const pageIndicator = document.getElementById("page-indicator");

let currentCategory = 0;

/* CATEGORY INFORMATION */
const categoryInfo = [
    {
        title: "THE CLASSIC",
        subtitle: "Old-school"
    },
    {
        title: "CRUSH CORNER",
        subtitle: "👀"
    },
    {
        title: "PARA SA TAONG ITO",
        subtitle: "Dedication"
    },
    {
        title: "LATE NIGHT THOUGHTS",
        subtitle: "Deep"
    },
    {
        title: "KALOKOHAN",
        subtitle: "Fun"
    }
];


/* DISPLAY CATEGORY */
function showCategory(index) {

    forms.forEach((form, i) => {

        form.classList.toggle("active", i === index);

    });

    categoryTitle.textContent = categoryInfo[index].title;

    categorySubtitle.textContent = categoryInfo[index].subtitle;

    const number = String(index + 1).padStart(2, "0");
    const total = String(forms.length).padStart(2, "0");

    categoryNumber.textContent = `${number} / ${total}`;

    pageIndicator.textContent = `PAGE ${number}`;

}


/* NEXT CATEGORY */
nextButton.addEventListener("click", () => {

    currentCategory++;

    if (currentCategory >= forms.length) {
        currentCategory = 0;
    }

    showCategory(currentCategory);

});


/* PREVIOUS CATEGORY */
prevButton.addEventListener("click", () => {

    currentCategory--;

    if (currentCategory < 0) {
        currentCategory = forms.length - 1;
    }

    showCategory(currentCategory);

});


/* INITIAL DISPLAY */
showCategory(currentCategory);


/* LOCAL STORAGE*/
function getSavedEntries() {
    try {
        return JSON.parse(
            localStorage.getItem("slambookEntries")
        ) || {};
    } catch (error) {
        console.error("Could not read saved entries:", error);
        return {};
    }

}


function saveEntries(entries) {
    localStorage.setItem(
        "slambookEntries",
        JSON.stringify(entries)
    );
}


/* FORM SUBMISSION */
forms.forEach(form => {
    form.addEventListener("submit", event => {
        event.preventDefault();

        const category = form.dataset.category;
        const fields = form.querySelectorAll("input, textarea");
        const hasEmptyField = Array.from(fields).some(
            field => field.value.trim() === ""
        );

        if (hasEmptyField) {
            alert("Bawal tamad! Answer all of it! ♡");
            return;
        }

        // Confirmation
        if (!confirm(`Final na? I-sure jud.`)) {
            return;
        }

        // Collect answers
        const formData = new FormData(form);
        const answers = {};

        formData.forEach((value, key) => {
            answers[key] = value.trim();
        });

        // Save to localStorage
        const savedEntries = getSavedEntries();

        savedEntries[category] = {
            answers,
            submittedAt: new Date().toISOString()
        };

        try {
            saveEntries(savedEntries);
        } catch (error) {
            alert("Unable to save your entry.");
            return;
        }

        // Clear form
        form.reset();
        closeSlambook();
        alert(`Your ${category} entry has been saved! ♡`);
    });
});


/* RETRIEVE SAVED ANSWERS*/
function getCategoryAnswers(category) {

    const entries = getSavedEntries();

    return entries[category]?.answers || null;

}