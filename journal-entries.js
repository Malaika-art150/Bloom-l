const savedEntries = document.getElementById("savedEntries");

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
    card.style.background = details.background;

    const picture = document.createElement("div");
    picture.textContent = details.picture;
    picture.style.fontSize = "55px";
    picture.style.textAlign = "center";
    picture.style.padding = "15px";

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