let sentiment;
const inputBox = document.getElementById('inputBox');
const emojiDisp = document.getElementById('emoji');
const status = document.getElementById('status');

// 1. Initialize the Sentiment model
sentiment = ml5.sentiment('movieReviews', modelReady);

function modelReady() {
    status.innerText = "AI Model Loaded! Start typing.";
}

// 2. Listen for typing
inputBox.addEventListener('input', () => {
    const text = inputBox.value;

    if (text.trim() === "") {
        resetUI();
        return;
    }

    // 3. Get the sentiment score (0 to 1)
    const prediction = sentiment.predict(text);
    const score = prediction.score;

    updateUI(score);
});

function updateUI(score) {
    // Logic to change colors and emojis based on score
    if (score > 0.7) {
        document.body.style.backgroundColor = "#FFD700"; // Happy Yellow
        emojiDisp.innerText = "🤩";
    } else if (score > 0.4) {
        document.body.style.backgroundColor = "#ADD8E6"; // Neutral Blue
        emojiDisp.innerText = "😐";
    } else {
        document.body.style.backgroundColor = "#483D8B"; // Sad/Deep Purple
        emojiDisp.innerText = "😢";
    }
    
    status.innerText = `Happiness Score: ${(score * 100).toFixed(0)}%`;
}

function resetUI() {
    document.body.style.backgroundColor = "#f0f0f0";
    emojiDisp.innerText = "😐";
    status.innerText = "Waiting for input...";
}