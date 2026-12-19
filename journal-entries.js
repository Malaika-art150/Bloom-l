const savedEntries = document.getElementById("savedEntries");

const calendarMonth = document.getElementById("calendarMonth");
const calendarDays = document.getElementById("calendarDays");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

let currentCalendarDate = new Date();
let selectedDate = null;

function renderCalendar() {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    calendarMonth.textContent = currentCalendarDate.toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" }
    );

    calendarDays.innerHTML = "";

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        calendarDays.appendChild(document.createElement("span"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateButton = document.createElement("button");
        dateButton.textContent = day;

       const savedDateKey =
    year + "-" +
    String(month + 1).padStart(2, "0") + "-" +
    String(day).padStart(2, "0");

if (localStorage.getItem("journal-" + savedDateKey)) {
    dateButton.style.border = "2px solid #d4a373";
    dateButton.style.fontWeight = "bold";
dateButton.style.boxShadow = "0 0 0 2px #d4a373";
} 
        const dateKey =
            year + "-" +
            String(month + 1).padStart(2, "0") + "-" +
            String(day).padStart(2, "0");

       dateButton.addEventListener("click", function () {
    selectedDate = dateKey;
    renderCalendar();

    const cards = document.querySelectorAll(".journal-card");
    let foundEntry = false;

    cards.forEach(function(card) {
        if (card.dataset.entryDate === dateKey) {
            card.style.display = "block";
            foundEntry = true;
        } else {
            card.style.display = "none";
        }
    });

    const oldMessage = document.getElementById("dateMessage");
    if (oldMessage) oldMessage.remove();

    if (!foundEntry) {
        const message = document.createElement("p");
        message.id = "dateMessage";
        message.textContent = "No journal entry saved for this day. 🍂";
        savedEntries.appendChild(message);
    }
});

        if (selectedDate === dateKey) {
            dateButton.style.background = "#a77b60";
            dateButton.style.color = "white";
        }

        calendarDays.appendChild(dateButton);
    }
}

prevMonth.addEventListener("click", function () {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
});

nextMonth.addEventListener("click", function () {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
});

renderCalendar();
const journalQuestions = [
    "What did you learn from your mistakes?",
    "What would you like to do tomorrow?",
    "Is there someone you wish to forgive?",
    "Is there someone you owe an apology to?",
    "What was one bad habit you noticed today?",
    "What advice would you give others?",
    "Where do you want to see yourself in 5 years?",
    "What are you thankful for today?"
];

const moodDetails = {
    happy: {
        heading: "A Happy Little Day",
        emoji: "😊",
        picture: "🌻",
        background: "#fff0c9"
    },
    peaceful: {
        heading: "A Peaceful Day",
        emoji: "🌿",
        picture: "🌳",
        background: "#e4eedf"
    },
    sad: {
       heading: "Feeling Sad",
        emoji: "🌧️",
        picture: "☔",
        background: "#e3e8f1"
    },
    grateful: {
        heading: "A Grateful Heart",
        emoji: "🤎",
        picture: "🍂",
        background: "#f1dfd0"
    },
    anxious: {
        heading: "A Day of Many Thoughts",
        emoji: "🦋",
        picture: "🦋",
        background: "#eee5f5"
    },
    motivated: {
        heading: "A Day of New Dreams",
        emoji: "🌻",
        picture: "🌼",
        background: "#fff0c9"
    },
    tired: {
        heading: "A Slow and Quiet Day",
        emoji: "☁️",
        picture: "🌙",
        background: "#e8e5ed"
    },
    hopeful: {
        heading: "A Hopeful Day",
        emoji: "🌸",
        picture: "🌷",
        background: "#f8e4e8"
    }
};

const journalKeys = [];

for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (key && key.startsWith("journal-")) {
        journalKeys.push(key);
    }
}

journalKeys.sort().reverse();

if (journalKeys.length === 0) {
    savedEntries.innerHTML = `
        <p class="empty-message">
            Your journal is waiting for its first memory. 🍂
        </p>
    `;
}

journalKeys.forEach(function(key) {

    const answers = JSON.parse(localStorage.getItem(key));

    if (!Array.isArray(answers)) return;

    const date = key.replace("journal-", "");

    const mood = localStorage.getItem("mood-" + date) || "happy";

    const details = moodDetails[mood] || moodDetails.happy;

    const card = document.createElement("div");
    card.className = "journal-card";
   card.dataset.entryDate = date;
    card.style.background = details.background;

   const picture = document.createElement("img");

picture.src = "mood-" + mood + ".png";
picture.alt = details.heading;

picture.style.width = "100%";
picture.style.maxWidth = "220px";
picture.style.height = "200px";
picture.style.objectFit = "contain";
picture.style.display = "block";
picture.style.margin = "0 auto 15px";
picture.style.borderRadius = "15px";
    const title = document.createElement("h3");
    title.textContent = details.heading;

    const moodText = document.createElement("p");
    moodText.textContent = "Mood: " + details.emoji;

    const dateText = document.createElement("p");
    dateText.textContent = "📅 " + date;

    const firstAnswer = answers.find(
        answer => answer && answer.trim() !== ""
    );

    const preview = document.createElement("p");
    preview.textContent = firstAnswer
        ? firstAnswer.substring(0, 100) + "..."
        : "A little memory from this day ♡";

    const viewButton = document.createElement("button");
    viewButton.textContent = "Read My Entry ♡";

    viewButton.addEventListener("click", function() {

        const detailsWindow = document.createElement("div");
        detailsWindow.className = "entry-popup";

        const content = document.createElement("div");
        content.className = "entry-popup-content";

        const heading = document.createElement("h2");
        heading.textContent = details.heading + " " + details.emoji;

        content.appendChild(heading);

        const dateHeading = document.createElement("p");
        dateHeading.textContent = date;
        content.appendChild(dateHeading);

        answers.forEach(function(answer, index) {

            const question = document.createElement("h4");
            question.textContent = journalQuestions[index];

            const answerText = document.createElement("p");
            answerText.textContent = answer || "No answer written.";

            content.appendChild(question);
            content.appendChild(answerText);
        });

        const closeButton = document.createElement("button");
        closeButton.textContent = "Close ♡";

        closeButton.addEventListener("click", function() {
            detailsWindow.remove();
        });

        content.appendChild(closeButton);
        detailsWindow.appendChild(content);

        detailsWindow.addEventListener("click", function(event) {
            if (event.target === detailsWindow) {
                detailsWindow.remove();
            }
        });

        document.body.appendChild(detailsWindow);
    });

    card.appendChild(picture);
    card.appendChild(title);
    card.appendChild(moodText);
    card.appendChild(dateText);
    card.appendChild(preview);
    card.appendChild(viewButton);

    savedEntries.appendChild(card);
});