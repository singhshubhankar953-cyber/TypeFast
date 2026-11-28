
// ==============================
// TYPING PARAGRAPHS
// ==============================

const passages = [

    // Technology
    "Technology is changing the world every day. Learning new skills and exploring new ideas can help us build a better future.",

    "Artificial intelligence is transforming the way people work, communicate and solve problems. The future belongs to those who keep learning.",

    "The internet connects millions of people around the world. Information is now available with just a few clicks.",

    "Programming is not just about writing code. It is about solving problems and creating things that make life easier.",

    // Gaming
    "Gaming is more than entertainment. It teaches teamwork, creativity, patience and the ability to make quick decisions.",

    "Every gamer knows the excitement of entering a new world, completing difficult missions and achieving unexpected victories.",

    "A powerful gaming setup can make every experience more enjoyable. Good performance and smooth gameplay matter to every player.",

    // Education
    "Success does not come overnight. It requires patience, consistency, discipline and the courage to keep moving forward.",

    "Every expert was once a beginner. Keep practicing, stay curious and never stop learning something new.",

    "Education gives people the knowledge and confidence to explore opportunities and achieve their dreams.",

    // Productivity
    "Time is one of the most valuable resources in life. Use it wisely, focus on your goals and make every moment count.",

    "Small improvements every day can create extraordinary results over time. Consistency is more powerful than motivation.",

    "A productive day starts with a clear plan. Focus on important tasks and avoid distractions whenever possible.",

    // Travel
    "Travel allows us to discover new places, experience different cultures and create memories that last a lifetime.",

    "Mountains, beaches and beautiful cities offer different experiences. Every journey has a story worth remembering.",

    // Nature
    "Nature has a special way of bringing peace to our minds. A quiet morning surrounded by trees can change the entire day.",

    "The beauty of the world can be found in small things, from a beautiful sunset to the sound of birds in the morning.",

    // General
    "Confidence grows when we step outside our comfort zone and face challenges with courage and determination.",

    "The best way to improve a skill is through regular practice. Progress may be slow, but every effort matters.",

    "Life is full of opportunities. Sometimes the smallest decision can lead to the biggest change in our future.",

    "Believe in your ability to improve. Stay focused, work hard and remember that every achievement starts with an idea."

];



// ==============================
// HTML ELEMENTS
// ==============================

const quote = document.getElementById("quote");
const input = document.getElementById("input");

const timer = document.getElementById("timer");
const wpm = document.getElementById("wpm");
const accuracy = document.getElementById("accuracy");

const restart = document.getElementById("restart");
const durationSelect = document.getElementById("duration");
const themeToggle = document.getElementById("themeToggle");

const testSection = document.getElementById("testSection");
const results = document.getElementById("results");


// Result elements

const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");

const correctChars = document.getElementById("correctChars");
const wrongChars = document.getElementById("wrongChars");

const finalDuration = document.getElementById("finalDuration");
const performanceMessage = document.getElementById("performanceMessage");

const tryAgain = document.getElementById("tryAgain");


// ==============================
// VARIABLES
// ==============================

let timeLeft = 60;
let testDuration = 60;

let started = false;
let finished = false;

let interval = null;
let currentText = "";

let startTime = null;


// ==============================
// START NEW TEST
// ==============================

function newTest() {

    clearInterval(interval);

    timeLeft = Number(durationSelect.value);
    testDuration = timeLeft;

    started = false;
    finished = false;

    startTime = null;

    input.value = "";
    input.disabled = false;

    timer.textContent = timeLeft;
    wpm.textContent = 0;
    accuracy.textContent = "100%";

    // Hide results
    results.hidden = true;

    // Show typing section
    testSection.hidden = false;

    // Select random paragraph
    currentText = passages[
        Math.floor(Math.random() * passages.length)
    ];

    // Display characters
    quote.innerHTML = "";

    currentText.split("").forEach(char => {

        const span = document.createElement("span");

        span.textContent = char;

        quote.appendChild(span);

    });

    input.focus();

}


// ==============================
// START TIMER
// ==============================

function startTimer() {

    if (started || finished) return;

    started = true;

    startTime = Date.now();

    interval = setInterval(() => {

        timeLeft--;

        timer.textContent = timeLeft;

        updateStats();

        if (timeLeft <= 0) {

            finishTest();

        }

    }, 1000);

}


// ==============================
// UPDATE STATISTICS
// ==============================

function updateStats() {

    const typed = input.value;

    const spans = quote.querySelectorAll("span");

    let correct = 0;

    // Check characters
    spans.forEach((span, index) => {

        const char = typed[index];

        if (char == null) {

            span.className = "";

        }

        else if (char === currentText[index]) {

            span.className = "correct";

            correct++;

        }

        else {

            span.className = "incorrect";

        }

    });

    // Calculate elapsed time
    const elapsed = startTime
        ? (Date.now() - startTime) / 1000
        : 0;

    // Calculate WPM
    const speed = elapsed > 0
        ? Math.round((correct / 5) / (elapsed / 60))
        : 0;

    // Calculate accuracy
    const accuracyValue = typed.length > 0
        ? Math.round((correct / typed.length) * 100)
        : 100;

    wpm.textContent = speed;

    accuracy.textContent = accuracyValue + "%";

}


// ==============================
// FINISH TEST
// ==============================

function finishTest() {

    if (finished) return;

    finished = true;

    clearInterval(interval);

    input.disabled = true;

    const typed = input.value;

    let correct = 0;

    // Count correct characters
    for (let i = 0; i < typed.length; i++) {

        if (typed[i] === currentText[i]) {

            correct++;

        }

    }

    const errors = typed.length - correct;

    // Calculate actual elapsed time
    const elapsed = startTime
        ? Math.max(1, Math.min(
            testDuration,
            (Date.now() - startTime) / 1000
        ))
        : 0;

    // Final WPM
    const finalSpeed = elapsed > 0
        ? Math.round((correct / 5) / (elapsed / 60))
        : 0;

    // Final accuracy
    const finalAccuracyValue = typed.length > 0
        ? Math.round((correct / typed.length) * 100)
        : 100;

    // Display results
    finalWpm.textContent = finalSpeed;

    finalAccuracy.textContent =
        finalAccuracyValue + "%";

    correctChars.textContent = correct;

    wrongChars.textContent = errors;

    finalDuration.textContent = testDuration + "s";


    // Performance message
    if (finalSpeed >= 70) {

        performanceMessage.textContent = "Excellent! You're a typing master! 🔥";

    }

    else if (finalSpeed >= 40) {

        performanceMessage.textContent = "Great Job! Keep improving! 🎯";

    }

    else if (finalSpeed >= 20) {

        performanceMessage.textContent = "Good effort! Keep practicing! 💪";

    }

    else {

        performanceMessage.textContent = "Keep practicing. You will improve! ❤️";

    }


    // Switch screens
    testSection.hidden = true;

    results.hidden = false;

}


// ==============================
// DETECT TYPING
// ==============================

input.addEventListener("input", () => {

    if (!started && input.value.length > 0) {

        startTimer();

    }

    updateStats();

    // Finish when paragraph is completed
    if (input.value.length >= currentText.length) {

        finishTest();

    }

});


// ==============================
// RESTART TEST
// ==============================

restart.addEventListener("click", newTest);

tryAgain.addEventListener("click", newTest);


// ==============================
// CHANGE TIMER
// ==============================

durationSelect.addEventListener("change", newTest);


// ==============================
// DARK AND LIGHT MODE
// ==============================

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

}

function updateThemeButton() {

    if (document.body.classList.contains("dark")) {

        themeToggle.textContent = "☀️ Light Mode";

    }

    else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

}

updateThemeButton();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem("theme", currentTheme);

    updateThemeButton();

});


// ==============================
// INITIALIZE WEBSITE
// ==============================

newTest();
currentText = passages[
    Math.floor(Math.random() * passages.length)
];
