const saveButton = document.getElementById("saveJournal");
const saveMessage = document.getElementById("saveMessage");
const dateDisplay = document.getElementById("journalDate");

const answers = document.querySelectorAll(".question-card textarea");

// Get today's date
const today = new Date();
const dateKey = today.toLocaleDateString("en-CA");

// Display today's date
dateDisplay.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

// Load today's saved answers
const savedEntry = JSON.parse(
    localStorage.getItem("journal-" + dateKey) || "null"
);
const moodSelect = document.getElementById("journalMood");

const savedMood = localStorage.getItem("mood-" + dateKey);

if (savedMood) {
    moodSelect.value = savedMood;
}
answers.forEach((textarea, index) => {
    if (savedEntry && savedEntry[index] !== undefined) {
        textarea.value = savedEntry[index];
    } else {
        textarea.value = "";
    }
});

// Save today's answers
saveButton.addEventListener("click", function () {
    const dailyAnswers = [];

    answers.forEach((textarea) => {
        dailyAnswers.push(textarea.value);
    });

    localStorage.setItem(
        "journal-" + dateKey,
        JSON.stringify(dailyAnswers)
    );
localStorage.setItem("mood-" + dateKey, moodSelect.value);
    saveMessage.textContent = "Today's journal is saved! 🍂";
});
const resetButton = document.getElementById("resetJournal");

resetButton.addEventListener("click", function () {
    const textareas = document.querySelectorAll(".question-card textarea");

    textareas.forEach(function (textarea) {
        textarea.value = "";
    });

    saveMessage.textContent = "Your journal is fresh again. 🍂";
});